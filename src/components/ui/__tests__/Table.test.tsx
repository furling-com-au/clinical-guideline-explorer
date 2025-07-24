import React from 'react';
import { render, screen } from '@testing-library/react';
import { Table } from '../Table';

describe('Table', () => {
  const headers = ['Name', 'Age', 'Role'];
  const rows = [
    ['John Doe', '30', 'Developer'],
    ['Jane Smith', '28', 'Designer'],
    ['Bob Johnson', '35', 'Manager']
  ];

  it('renders the table with headers and rows', () => {
    render(<Table headers={headers} rows={rows} />);
    
    // Check headers
    headers.forEach(header => {
      expect(screen.getByText(header)).toBeInTheDocument();
    });
    
    // Check all cell values
    rows.flat().forEach(cell => {
      expect(screen.getByText(cell)).toBeInTheDocument();
    });
  });

  it('applies custom className when provided', () => {
    const { container } = render(<Table headers={headers} rows={rows} className="custom-class" />);
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('renders an empty table when no rows are provided', () => {
    render(<Table headers={headers} rows={[]} />);
    
    // Headers should still be present
    headers.forEach(header => {
      expect(screen.getByText(header)).toBeInTheDocument();
    });
    
    // No rows should be rendered
    expect(document.querySelectorAll('tbody tr').length).toBe(0);
  });
});