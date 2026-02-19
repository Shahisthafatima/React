import React from 'react'

function Counterwithout() {
    let count =0;
    function counter(){
        count++
        console.log(count);
        
    }
  return (
    <div>Counter exapmle without usestate</div>
  )
}

export default Counterwithout