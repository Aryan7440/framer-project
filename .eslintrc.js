module.exports = {
  extends: ['react-app', 'react-app/jest'],
  rules: {
    // Disable unused variable warnings
    'no-unused-vars': 'off',
    
    // Disable target="_blank" security warnings
    'react/jsx-no-target-blank': 'off',
    
    // Disable redundant alt text warnings
    'jsx-a11y/img-redundant-alt': 'off',
    
    // Disable anchor content warnings
    'jsx-a11y/anchor-has-content': 'off',
    
    // Or make them warnings instead of errors
    // 'no-unused-vars': 'warn',
    // 'react/jsx-no-target-blank': 'warn',
  },
};
