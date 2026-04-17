import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { DashboardPage } from './pages/DashboardPage';
import { AboutPage } from './pages/AboutPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'product/:id', Component: ProductDetailPage },
      { path: 'checkout', Component: CheckoutPage },
      { path: 'dashboard', Component: DashboardPage },
      { path: 'about', Component: AboutPage },
      { path: 'categories', Component: CategoriesPage },
      { path: 'category/:slug', Component: CategoriesPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);
