# Modern React Admin Dashboard

A feature-rich, high-performance admin dashboard built with **React 19**, **Vite**, and **Tailwind CSS v4**. This project showcases a modern component-driven architecture with a focus on performance, accessibility, and user experience.

> **Note**: This entire project is AI generated using Antigravity. It shows the capabilities of AI in building complex web applications through vibe-based development.

## 🚀 Key Features

- **🔐 Authentication**: Secure login/register flow with role-based access control and persistent sessions (Zustand + LocalStorage).
- **📊 Interactive Dashboard**: Real-time analytics and metrics visualization using Recharts.
- **🖱️ Drag & Drop Customization**: Fully customizable dashboard layout. Rearrange widgets to suit your needs.
- **🏗️ Advanced Data Grid**: Robust tables for User and Product management featuring:
  - Client-side sorting and global filtering.
  - CSV Data Export.
  - Efficient Pagination.
- **📅 Calendar Integration**: Integrated scheduling and event management system.
- **🌍 Multi-language Support (i18n)**: Instant language switching between English and Spanish.
- **🌓 Theme Support**: Seamless Light and Dark mode transition.
- **⚡ Optimized Performance**: Route-based code splitting and lazy loading with custom skeleton placeholders.

## 🛠️ Tech Stack

- **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite 7](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Routing**: [React Router 7](https://reactrouter.com/)
- **Data Fetching**: [TanStack Query v5](https://tanstack.com/query)
- **Form/UI Logic**: [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Tables**: [TanStack Table v8](https://tanstack.com/table)
- **Internationalization**: [i18next](https://www.i18next.com/)

## 🧪 Testing & Quality

- **Unit/Integration Testing**: [Vitest](https://vitest.dev/)
- **E2E Testing**: [Playwright](https://playwright.dev/)
- **Documentation**: [Storybook](https://storybook.js.org/) (Interactive component sandbox)

## 🏁 Getting Started

### Prerequisites

- Node.js (Latest LTS version recommended)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install
```

### Development Scripts

| Command                   | Description                                                   |
| :------------------------ | :------------------------------------------------------------ |
| `npm run dev`             | Starts the development server at `http://localhost:5173`      |
| `npm run build`           | Generates an optimized production build in the `dist/` folder |
| `npm run preview`         | Previews the production build locally                         |
| `npm test`                | Runs unit and integration tests via Vitest                    |
| `npm run test:e2e`        | Executes Playwright end-to-end tests                          |
| `npm run storybook`       | Launches the interactive Storybook documentation              |
| `npm run build-storybook` | Builds the static Storybook site                              |

## 📁 Project Structure

```text
src/
├── components/     # Atomic UI components and feature-specific components
├── e2e/           # Playwright E2E test files
├── i18n/           # Translation files and i18next configuration
├── layouts/        # Page layouts (Main, Auth)
├── pages/          # Individual page views
├── store/          # Zustand global state stores
├── utils/          # Helper functions and utilities
└── main.tsx        # Application entry point
```

## 📄 License

This project is open-source and available under the MIT License.
