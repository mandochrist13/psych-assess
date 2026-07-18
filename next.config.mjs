/** @type {import('next').NextConfig} */
const nextConfig = {
  // Le typecheck fait partie du build : les erreurs TypeScript ne sont pas masquées.
  images: {
    // Next 16 rejette toute qualité non déclarée ici (75 = valeur par défaut).
    // 85 sert à l'image de fond du hero, affichée en plein écran.
    qualities: [75, 85],
  },
}

export default nextConfig
