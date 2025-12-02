# DesignRoast.ai ☕🔥

![DesignRoast.ai Banner](https://placehold.co/1200x630/1a1a1a/ffffff?text=DesignRoast.ai)

**Your Design Sucks. Let AI Fix It.**

DesignRoast.ai is a viral web application that uses Google's **Gemini 2.0 Flash** to brutally roast your website's design and then automatically generate clean, modern React code to fix it.

> 🚀 **Live Demo**: [https://roast.codevaly.com](https://roast.codevaly.com)

## ✨ Features

- **🔥 AI Roasting**: Upload a screenshot and get a humorous, no-holds-barred critique of your design choices.
- **✨ AI Fixer**: Automatically generates a "Premium" version of your interface using React and Tailwind CSS.
- **🔒 Viral Loop**: Users must share their roast on LinkedIn/Twitter to unlock the "Fixed" version.
- **⚡ Fast & Modern**: Built with Next.js 14, Tailwind CSS, and shadcn/ui.
- **🛡️ Rate Limiting**: Protected by Upstash Redis to prevent abuse.
- **👀 Live Preview**: Integrated Sandpack editor to render the generated code instantly.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [lucide-react](https://lucide.dev/)
- **AI Model**: [Google Gemini 2.0 Flash](https://deepmind.google/technologies/gemini/)
- **Database/Cache**: [Upstash Redis](https://upstash.com/)
- **Deployment**: Vercel / cPanel (Node.js)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A Google Gemini API Key
- An Upstash Redis Database (Free Tier works)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/design-roast-ai.git
    cd design-roast-ai
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up environment variables**:
    Create a `.env.local` file in the root directory:
    ```env
    # Google Gemini API
    GEMINI_API_KEY=your_gemini_api_key

    # Upstash Redis (for Rate Limiting)
    UPSTASH_REDIS_REST_URL=your_upstash_url
    UPSTASH_REDIS_REST_TOKEN=your_upstash_token
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## 📦 Deployment

### Vercel (Recommended)

The easiest way to deploy is to use the [Vercel Platform](https://vercel.com/new).

1.  Push your code to GitHub.
2.  Import the project into Vercel.
3.  Add your Environment Variables in the Vercel dashboard.
4.  Deploy!

### cPanel (Node.js)

See [DEPLOY_CPANEL.md](./DEPLOY_CPANEL.md) for detailed instructions on deploying to a cPanel Node.js environment.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Google Gemini](https://ai.google.dev/)
- [Sandpack](https://sandpack.codesandbox.io/)
