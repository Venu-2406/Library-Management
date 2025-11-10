# Online Library System

A simple and responsive online library web application built with React and Redux, featuring book browsing, filtering, detailed views, and book addition.

## Features

- **Book Browsing & Filtering**  
  Browse books with search by title, author, or category. Filter by categories dynamically.

- **Book Details**  
  View detailed pages for each book with description, ratings, price, and metadata.

- **Add Books**  
  Add new books to the collection through a user-friendly form with validation.

- **Responsive Design**  
  Mobile-friendly layouts for all screens and components.

- **Routing**  
  React Router for seamless navigation between Home, Browse, Details, Add Book, and Error pages.

- **Error Handling**  
  Custom 404 pages for invalid routes or missing resource IDs.

## Installation

1. Clone the repository:  
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

text

2. Navigate into project directory:  
   cd YOUR-REPO-NAME

text

3. Install dependencies:  
   npm install

text

4. Start the development server:  
   npm start

text

5. Open [http://localhost:3000](http://localhost:3000) to use the app in your browser.

## File Structure

- `/src/components`: React components like BookCard, SearchFilter, NavigationBar, BookDetailView, AddBookForm, etc.
- `/src/utils`: Utility files including mock data and Redux slices.
- `/src/redux`: Redux store and slices.
- `/public`: Static assets like images and favicon.

## Technologies Used

- React
- Redux Toolkit
- React Router DOM
- CSS for styling and responsiveness
- React Hot Toast for notifications
- FontAwesome for icons

## Notes

- The app uses local mock data and Redux for state management; no backend API included.
- All data manipulations happen client-side for demo purposes.

## License

MIT License.
