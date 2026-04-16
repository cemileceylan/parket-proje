
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        phone: { label: "Telefon", type: "text" },
        password: { label: "Şifre", type: "password" }
      },
      async authorize(credentials) {
        // Test kullanıcısı: 555 / 123
        if (credentials?.phone === "555" && credentials?.password === "123") {
          return { 
            id: "1", 
            name: "Sürücü", // Ekranda görünecek isim
            role: "user" 
          };
        }
        
        // Admin kullanıcısı: admin / admin123
        if (credentials?.phone === "admin" && credentials?.password === "admin123") {
          return { 
            id: "2", 
            name: "Yönetici", 
            role: "admin" 
          };
        }

        return null;
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.name = user.name;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
        session.user.name = token.name;
      }
      return session;
    }
  },
  pages: {
    signIn: "/",
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
