import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // C'est ici que nous allons vérifier l'utilisateur dans votre MySQL
        if (!credentials?.email || !credentials?.password) return null;

        // Pour l'instant, on retourne null pour ne pas bloquer
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login", // On indique à NextAuth notre future page de connexion
  },
});
