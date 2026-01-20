import Link from 'next/link'
import { ArrowLeft, ShoppingBag } from 'lucide-react'

export default function CartPage() {
    return (
        <main className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">
            <div className="text-center space-y-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mx-auto">
                    <ShoppingBag className="w-10 h-10 text-gray-400" />
                </div>
                <h1 className="text-5xl font-serif tracking-tight text-gray-900">Panier</h1>
                <p className="text-gray-500 font-light tracking-wide">Votre panier est vide</p>
                <Link href="/collection" className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-full text-xs uppercase tracking-widest font-medium hover:bg-gray-800 transition-colors">
                    Découvrir La Collection
                </Link>
                <div>
                    <Link href="/" className="inline-flex items-center gap-2 text-sm tracking-widest text-gray-600 hover:text-gray-900 transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        Retour
                    </Link>
                </div>
            </div>
        </main>
    )
}
