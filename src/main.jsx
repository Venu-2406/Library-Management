import { createRoot } from "react-dom/client";
import "./index.css";
import MainApp from "./App.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import LibraryHome from "./pages/Home.jsx";
import PageNotFound from "./pages/NotFound.jsx";
import BooksBrowser from "./pages/BrowseBooks.jsx";
import BookDetailView from "./pages/BookDetails.jsx";
import AddBookForm from "./pages/AddBook.jsx";
import store from "./utils/appStore.js";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainApp />,
    errorElement: <PageNotFound />,
    children: [
      {
        path: "/",
        element: <LibraryHome />,
      },
      {
        path: "/books",
        element: <BooksBrowser />,
      },
      {
        path: "/books/:category",
        element: <BooksBrowser />,
      },
      {
        path: "/books/details/:id",
        element: <BookDetailView />,
      },
      {
        path: "/add-book",
        element: <AddBookForm />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
    <Toaster position="top-right" reverseOrder={true} />
  </Provider>
);
