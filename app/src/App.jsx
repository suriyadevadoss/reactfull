
import React from 'react'
import Component from './component'
import Propss from './props'
import Propsanother from './propsanother'
import Spreadoperator from './spreadoperator'
import Usestate from './usestate'
import { Namevariable } from './usecontext'
import Usecontexts from './usecontexts'


function App() {
  const property={
    name:"nandhini",
    age:"parkavi"

  }
  return (
    <div>
      <Component/>
      <Propss name="suriya" age="21"/>
      <Propsanother sur={property.name} ages={property.age}/>
      <Spreadoperator {...property}/>
      <Usestate/>
      <Namevariable.Provider value="devadoss">
               <Usecontexts/>
      </Namevariable.Provider>
    </div>
  )
}

export default App
