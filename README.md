# Studio Éclat — plateforme de réservation

## Mise en ligne sur Vercel

1. Créez un dépôt GitHub avec le contenu de ce dossier.
2. Importez ce dépôt dans Vercel. Le framework Next.js est détecté automatiquement.
3. Dans **Settings → Environment Variables**, ajoutez `NEXT_PUBLIC_PAYPAL_LINK` avec votre lien PayPal pour l’acompte de 15 €.
4. Déployez.

## Important avant la mise en production

Cette première version garde les réservations dans le navigateur afin d’être immédiatement testable. Pour que les réservations soient communes à toutes les clientes et que PayPal confirme le paiement automatiquement, branchez une base Supabase et l’API/webhook PayPal. Il faut aussi protéger l’espace « Mon planning » par un mot de passe.
