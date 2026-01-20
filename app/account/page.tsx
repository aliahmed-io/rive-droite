import Link from 'next/link'
import { ArrowLeft, User } from 'lucide-react'

export default function AccountPage() {
    return (
        <main className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">
            <div className="text-center space-y-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mx-auto">
                    <User className="w-10 h-10 text-gray-400" />
                </div>
                <h1 className="text-5xl font-serif tracking-tight text-gray-900">Mon Compte</h1>
                <p className="text-gray-500 font-light tracking-wide">Page en construction</p>
                <Link href="/" className="inline-flex items-center gap-2 text-sm tracking-widest text-gray-600 hover:text-gray-900 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Retour
                </Link>
            </div>
        </main>
    )
}
