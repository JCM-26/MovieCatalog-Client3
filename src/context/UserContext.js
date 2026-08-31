import React from 'react';

// Creates a Context object.
// A context object lets us share information (like the logged-in user)
// across components without prop-drilling through every level.
const UserContext = React.createContext();

// The "Provider" component supplies the value to any component that consumes the context.
export const UserProvider = UserContext.Provider;

export default UserContext;
