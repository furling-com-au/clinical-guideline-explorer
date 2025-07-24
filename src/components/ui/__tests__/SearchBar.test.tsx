import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../SearchBar';

describe('SearchBar Component', () => {
  const mockOnSearch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with default placeholder', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    // Check if the search input is rendered with default placeholder
    const searchInput = screen.getByPlaceholderText('Search guidelines...');
    expect(searchInput).toBeInTheDocument();
    
    // Check if the search button is rendered
    const searchButton = screen.getByRole('button');
    expect(searchButton).toBeInTheDocument();
  });

  it('renders with custom placeholder', () => {
    const customPlaceholder = 'Custom search placeholder';
    render(<SearchBar onSearch={mockOnSearch} placeholder={customPlaceholder} />);
    
    // Check if the search input is rendered with custom placeholder
    const searchInput = screen.getByPlaceholderText(customPlaceholder);
    expect(searchInput).toBeInTheDocument();
  });

  it('updates input value when typing', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    // Get the search input
    const searchInput = screen.getByRole('searchbox');
    
    // Type in the search input
    fireEvent.change(searchInput, { target: { value: 'test query' } });
    
    // Check if the input value is updated
    expect(searchInput).toHaveValue('test query');
  });

  it('calls onSearch with input value when form is submitted', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    // Get the search input and form
    const searchInput = screen.getByRole('searchbox');
    const form = searchInput.closest('form');
    
    // Type in the search input
    fireEvent.change(searchInput, { target: { value: 'test query' } });
    
    // Submit the form
    fireEvent.submit(form!);
    
    // Check if onSearch was called with the correct query
    expect(mockOnSearch).toHaveBeenCalledWith('test query');
  });

  it('calls onSearch when search button is clicked', () => {
    render(<SearchBar onSearch={mockOnSearch} />);
    
    // Get the search input and button
    const searchInput = screen.getByRole('searchbox');
    const searchButton = screen.getByRole('button');
    
    // Type in the search input
    fireEvent.change(searchInput, { target: { value: 'test query' } });
    
    // Click the search button
    fireEvent.click(searchButton);
    
    // Check if onSearch was called with the correct query
    expect(mockOnSearch).toHaveBeenCalledWith('test query');
  });
});