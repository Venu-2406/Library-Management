import { useState, useEffect } from "react";
import { books as mockBooks } from "../utils/mockData";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addBook } from "../utils/addBookSlice";

function AddBook() {
  const [formData, setFormData] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const reduxBooks = useSelector((state) => state.addBook.books) || [];
  const allBooks = [...mockBooks, ...reduxBooks];
  const categories = [...new Set(allBooks.map((book) => book.category))];
  const MAX_PRICE_LIMIT = 9999.99;
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (formData.category && !selectedCategory) {
      setSelectedCategory(formData.category);
    }
  }, [formData.category, selectedCategory]);

  const capitalize = (str) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

  const validateInputs = (data) => {
    const errors = {};

    if (!data.title || data.title.trim().length < 2)
      errors.title = "Title must have at least 2 characters";

    if (!data.author || data.author.trim().length < 2)
      errors.author = "Author's name must have at least 2 characters";

    if (!data.category || data.category.trim().length < 2)
      errors.category = "Category is required";

    if (!data.isbn || !/^\d{10,13}$/.test(data.isbn))
      errors.isbn = "ISBN must be a number with 10 to 13 digits";

    if (!data.description || data.description.trim().length < 10)
      errors.description = "Description should be minimum 10 characters";

    if (
      !data.cover_image ||
      !/^https?:\/\/.+\.(jpg|jpeg|png|webp)(\?.*)?$/i.test(data.cover_image)
    )
      errors.cover_image =
        "Cover image URL must be valid and in jpg, jpeg, png, or webp format";

    if (!data.price || parseFloat(data.price) <= 0)
      errors.price = "Price must be greater than ₹0";
    else if (parseFloat(data.price) > MAX_PRICE_LIMIT)
      errors.price = `Price cannot exceed ₹${MAX_PRICE_LIMIT}`;

    return errors;
  };

  const onFormSubmit = (e) => {
    e.preventDefault();

    const bookData = {
      ...formData,
      category: capitalize(formData.category),
      id: `${Date.now()}`,
      rating: formData.rating ? formData.rating : 4.5,
    };
    const validationErrors = validateInputs(bookData);
    setFormErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      dispatch(addBook(bookData));
      alert(`${bookData.title} has been added!`);
      navigate("/books");
    }
  };

  return (
    <main className="add-book-form-container">
      <h1>Add New Book</h1>
      <p>Please complete the form below to add a book to the collection</p>
      <form className="book-form" onSubmit={onFormSubmit} noValidate>
        <section className="basic-info">
          <h3>Basic Information</h3>

          <label htmlFor="title">
            Title: <span className="required">*</span>
          </label>
          <input
            id="title"
            type="text"
            autoComplete="off"
            required
            value={formData.title || ""}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, title: e.target.value }))
            }
          />
          {formErrors.title && <p className="error-msg">{formErrors.title}</p>}

          <label htmlFor="author">
            Author Name: <span className="required">*</span>
          </label>
          <input
            id="author"
            type="text"
            autoComplete="off"
            required
            value={formData.author || ""}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, author: e.target.value }))
            }
          />
          {formErrors.author && (
            <p className="error-msg">{formErrors.author}</p>
          )}

          <label htmlFor="category">
            Category: <span className="required">*</span>
          </label>
          <select
            id="category"
            required
            value={selectedCategory}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedCategory(val);
              setFormData((prev) => ({
                ...prev,
                category: val !== "other" ? val : "",
              }));
            }}
          >
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
            <option value="other">Other</option>
          </select>
          {selectedCategory === "other" && (
            <input
              type="text"
              id="custom-category"
              placeholder="Enter custom category"
              onChange={(e) =>
                setFormData((prev) => {
                  const val = e.target.value.trim();
                  return {
                    ...prev,
                    category: capitalize(val),
                  };
                })
              }
            />
          )}
          {formErrors.category && (
            <p className="error-msg">{formErrors.category}</p>
          )}

          <label htmlFor="isbn">
            ISBN (no hyphens): <span className="required">*</span>
          </label>
          <input
            id="isbn"
            type="text"
            autoComplete="off"
            required
            value={formData.isbn || ""}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, isbn: e.target.value.trim() }))
            }
          />
          {formErrors.isbn && <p className="error-msg">{formErrors.isbn}</p>}
        </section>

        <section className="descriptive-content">
          <h3>Description</h3>
          <label htmlFor="description">
            Description: <span className="required">*</span>
          </label>
          <textarea
            id="description"
            required
            value={formData.description || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                description: e.target.value.trim(),
              }))
            }
          />
          {formErrors.description && (
            <p className="error-msg">{formErrors.description}</p>
          )}

          <label htmlFor="cover_image">
            Cover Image URL: <span className="required">*</span>
          </label>
          <input
            id="cover_image"
            type="url"
            autoComplete="off"
            required
            value={formData.cover_image || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                cover_image: e.target.value.trim(),
              }))
            }
          />
          {formErrors.cover_image && (
            <p className="error-msg">{formErrors.cover_image}</p>
          )}
        </section>

        <section className="commercial-info">
          <h3>Commercial Details</h3>
          <label htmlFor="price">
            Price (₹): <span className="required">*</span>
          </label>
          <input
            id="price"
            type="number"
            autoComplete="off"
            min="0.01"
            max={MAX_PRICE_LIMIT}
            step="0.01"
            value={formData.price || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                price: parseFloat(e.target.value),
              }))
            }
          />
          {formErrors.price && <p className="error-msg">{formErrors.price}</p>}

          <label htmlFor="rating">Rating (Optional):</label>
          <input
            id="rating"
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={formData.rating || 4.5}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                rating: parseFloat(e.target.value),
              }))
            }
          />
          <div id="rating-display">
            {formData.rating > 0 && (
              <img
                src="https://img.icons8.com/?size=100&id=qdQpy48X3Rjv&format=png&color=000000"
                alt="star icon"
              />
            )}
            <span>{formData.rating}</span>
          </div>
        </section>

        <button type="submit">Submit</button>
      </form>
    </main>
  );
}

export default AddBook;
