# Next.js and Firebase Studio Project

This is a modern, responsive web application built with Next.js, React, and Tailwind CSS, developed within Firebase Studio. It features a visually rich, 3D-styled interface created entirely with CSS, demonstrating advanced styling techniques without the use of images.

## Project Structure

The project follows a standard Next.js App Router structure.

```
.
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles and Tailwind CSS directives
│   │   ├── layout.tsx      # Root layout for the application
│   │   └── page.tsx        # Main entry point for the home page
│   ├── components/
│   │   ├── icons/          # SVG icon components
│   │   ├── layout/         # Layout components (Header, Footer)
│   │   ├── sections/       # UI components for each page section (Hero, About, etc.)
│   │   └── ui/             # Reusable UI components from ShadCN
│   ├── hooks/
│   │   └── use-toast.ts    # Hook for displaying toast notifications
│   ├── lib/
│   │   ├── data.ts         # Static data for the application
│   │   ├── schemas.ts      # Zod schemas for form validation
│   │   └── utils.ts        # Utility functions, including cn() for classnames
├── public/                 # Static assets (this project currently has none)
├── .env                    # Environment variables (currently empty)
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Technologies Used

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React](https://reactjs.org/)
- **Styling**:
    - [Tailwind CSS](https://tailwindcss.com/): A utility-first CSS framework for rapid UI development.
    - [ShadCN/UI](https://ui.shadcn.com/): A collection of re-usable UI components built with Radix UI and Tailwind CSS.
    - **Advanced CSS**: Custom gradients, box-shadows, text-shadows, and perspective transforms are used to create hyper-realistic 3D effects and immersive backgrounds without using any images.
- **Linting & Formatting**: Integrated with Next.js defaults.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or a compatible package manager

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <your-project-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Development Server

To run the project locally in development mode, execute the following command:

```bash
npm run dev
```

This will start the development server, typically on [http://localhost:9002](http://localhost:9002). The app will automatically reload when you make changes to the code.

### Building for Production

To create a production-ready build of your application, run:

```bash
npm run build
```

This command compiles and optimizes your code. You can then start the production server with:

```bash
npm run start
```
