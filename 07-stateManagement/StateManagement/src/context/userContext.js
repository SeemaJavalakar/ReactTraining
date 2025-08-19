import React from 'react'

//UserContext act as provider, whichever component wrapped under this component get context access, which act like global context, This should be put in a fragment.
{/* <UserContext>
  <Component1/>
  <Componentn2/>
</UserContext> */}
const UserContext =  React.createContext()

export default UserContext;

