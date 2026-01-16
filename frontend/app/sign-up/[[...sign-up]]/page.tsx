import { SignUp } from "@clerk/nextjs";

export default function Page() {
    return (
        <div className="flex items-center justify-center p-20 min-h-[80vh]">
            <SignUp appearance={{
                elements: {
                    formButtonPrimary: 'bg-pink-600 hover:bg-pink-500 text-sm normal-case',
                    card: 'bg-black/50 backdrop-blur-xl border border-white/10'
                }
            }} />
        </div>
    );
}
