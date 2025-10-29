import Book from "../models/bookModel.js"; // MongoDB model

export const getAllBooks = async () => {
    return await Book.find();
};

export const getBookById = async (id) => {
    return await Book.findById(id);
};

export const createBook = async (bookData) => {
    const book = new Book(bookData);
    return await book.save();
};

export const updateBook = async (id, bookData) => {
    return await Book.findByIdAndUpdate(id, bookData, { new: true });
};

export const deleteBook = async (id) => {
    return await Book.findByIdAndDelete(id);
};
