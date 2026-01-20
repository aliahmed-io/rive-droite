import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">
            <div className="text-center space-y-6">
                <h1 className="text-5xl font-serif tracking-tight text-gray-900">Politique de Confidentialité</h1>
                <p className="text-gray-500 font-light tracking-wide">Page en construction</p>
                <Link href="/" className="inline-flex items-center gap-2 text-sm tracking-widest text-gray-600 hover:text-gray-900 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Retour
                </Link>
            </div>
        </main>
    )
}
