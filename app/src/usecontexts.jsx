import React, { useContext } from 'react'
import { Namevariable } from './usecontext'

function Usecontexts() {
    const use =useContext(Namevariable);
  return (
    <>
      <h1>my name is{use}</h1>
    </>
  )
}

export default Usecontexts
