// Mock for mermaid library to avoid ES module issues in Jest
const mermaid = {
  initialize: jest.fn(),
  render: jest.fn().mockResolvedValue({
    svg: '<svg><g><text>Test Diagram</text></g></svg>',
  }),
  contentLoaded: jest.fn(),
};

module.exports = {
  default: mermaid,
  __esModule: true,
};