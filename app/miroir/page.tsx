import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'

export default function MiroirPage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200 flex items-center justify-center">
            <div className="text-center space-y-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/80 backdrop-blur-sm shadow-lg mx-auto">
                    <Sparkles className="w-10 h-10 text-pink-500" />
                </div>
                <h1 className="text-5xl font-serif tracking-tight text-gray-900">Miroir Magique</h1>
                <p className="text-gray-600 font-light tracking-wide max-w-md mx-auto">
                    Notre technologie d'essayage virtuel arrive bientôt.<br />
                    Préparez-vous à découvrir votre look parfait.
                </p>
                <Link href="/" className="inline-flex items-center gap-2 text-sm tracking-widest text-gray-600 hover:text-gray-900 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Retour
                </Link>
            </div>
        </main>
    )
}
