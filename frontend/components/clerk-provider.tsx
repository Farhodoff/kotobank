
import { ClerkProvider, SignIn, SignUp } from '@clerk/nextjs'
import { dark } from '@clerk/themes'

export const metadata = {
    title: 'JishoUz - Login',
}

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <ClerkProvider
            appearance={{
                baseTheme: dark,
                variables: {
                    colorPrimary: '#ff2d55',
                    colorBackground: '#0d0b14',
                    colorInputBackground: '#1a1625',
                    colorInputText: 'white',
                }
            }}
        >
            {children}
        </ClerkProvider>
    )
}
