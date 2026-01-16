import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import prisma from '@/lib/db'

export async function POST(req: Request) {
    // You can find this in the Clerk Dashboard -> Webhooks -> choose the webhook
    const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET

    if (!WEBHOOK_SECRET) {
        throw new Error('Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local')
    }

    // Get the headers
    const headerPayload = await headers();
    const svix_id = headerPayload.get("svix-id");
    const svix_timestamp = headerPayload.get("svix-timestamp");
    const svix_signature = headerPayload.get("svix-signature");

    // If there are no headers, error out
    if (!svix_id || !svix_timestamp || !svix_signature) {
        return new Response('Error occured -- no svix headers', {
            status: 400
        })
    }

    // Get the body
    const payload = await req.json()
    const body = JSON.stringify(payload)

    // Create a new Svix instance with your secret.
    const wh = new Webhook(WEBHOOK_SECRET || '') // Provide an empty string if secret is missing, as it will be handled by the if condition below

    let evt: WebhookEvent

    // Verify the payload with the headers
    try {
        if (WEBHOOK_SECRET) {
            evt = wh.verify(body, {
                "svix-id": svix_id,
                "svix-timestamp": svix_timestamp,
                "svix-signature": svix_signature,
            }) as WebhookEvent
        } else {
            console.warn('WEBHOOK_SECRET is missing, skipping verification for DEV mode.')
            evt = payload as WebhookEvent
        }
    } catch (err) {
        console.error('Error verifying webhook:', err)
        return new Response('Error occured', {
            status: 400
        })
    }

    // Handle the event
    const eventType = evt.type

    if (eventType === 'user.created') {
        const { id, email_addresses, first_name, last_name } = evt.data;

        const email = email_addresses[0]?.email_address;

        if (email) {
            /*
            // Uncomment this when Webhook Secret is set up
            await prisma.user.create({
                data: {
                    id: id,
                    email: email,
                    firstName: first_name,
                    lastName: last_name,
                }
            })
            */
            console.log(`[DEV MODE] User created event received for: ${email} (ID: ${id})`)
        }
    }

    if (eventType === 'user.updated') {
        const { id, email_addresses, first_name, last_name } = evt.data;
        const email = email_addresses[0]?.email_address;

        await prisma.user.update({
            where: { id: id },
            data: {
                email: email,
                firstName: first_name,
                lastName: last_name,
            }
        })
        console.log(`User updated in DB: ${id}`)
    }

    if (eventType === 'user.deleted') {
        const { id } = evt.data;
        if (id) {
            await prisma.user.delete({
                where: { id: id }
            })
            console.log(`User deleted in DB: ${id}`)
        }
    }

    return new Response('', { status: 200 })
}
