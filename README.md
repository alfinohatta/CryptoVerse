it # CryptoVerse Landing Page

This is a modern and visually appealing landing page for CryptoVerse, a platform for buying, selling, and managing digital assets in Latin America. The project is built with Next.js and styled with Tailwind CSS, featuring a responsive design that looks great on all devices.

## Project Structure

The project follows a standard Next.js App Router structure:

-   **/src/app/**: Contains the core application, including the main layout (`layout.tsx`) and the primary page (`page.tsx`).
-   **/src/components/**: Houses all the React components, organized into subdirectories:
    -   **/layout/**: Components that define the overall page structure, such as the header and footer.
    -   **/sections/**: Individual content sections that make up the landing page (e.g., Hero, About, Services).
    -   **/ui/**: Reusable UI elements from the ShadCN library, such as buttons, cards, and forms.
-   **/src/lib/**: Includes utility functions, with `utils.ts` providing helper functions for styling.
-   **/src/hooks/**: Custom React hooks used throughout the application.
-   **/public/**: Reserved for static assets like images and fonts (currently unused for images).
-   **/tailwind.config.ts**: The configuration file for Tailwind CSS, where the design system and custom styles are defined.
-   **/next.config.js**: The configuration file for Next.js.
-   **/package.json**: Lists all project dependencies and defines the scripts for running, building, and linting the application.

## Tools and Frameworks

-   **[Next.js](https://nextjs.org/)**: A powerful React framework for building fast and scalable web applications.
-   **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
-   **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
-   **[ShadCN UI](https://ui.shadcn.com/)**: A collection of beautifully designed and accessible UI components.
-   **[Lucide React](https://lucide.dev/)**: A library of simply designed and elegant icons.
-   **[TypeScript](https://www.typescriptlang.org/)**: A statically typed superset of JavaScript that enhances code quality and developer productivity.

## Getting Started

To get the project up and running on your local machine, follow these simple steps.

### Prerequisites

Make sure you have Node.js and npm installed on your system.

### Installation

1.  Clone the repository to your local machine.
2.  Navigate to the project directory and install the required dependencies:

    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will launch the application in development mode. Open [http://localhost:9002](http://localhost:9002) in your browser to see the result. The page will automatically reload as you make changes to the code.
