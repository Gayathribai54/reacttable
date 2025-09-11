import React from 'react';
import "./App.css";

const App = () => {

  let table = [];
  let row = [];
  for (let i = 1; i <= 100; i++) {
    row.push(i);
    if (row.length === 10) {
      table.push(row);
      row = [];
    }
  }


  const rows = table.map((row, rowIndex) => {
    const cells = row.map((num, colIndex) => <td key={colIndex}>{num}</td>);
    return <tr key={rowIndex}>{cells}</tr>;
  });







  return (
    <>
    <h1>Numbers</h1>
    <table className='table'>
       <tbody>
        {rows}
       </tbody>
    </table>
    </>
  )
}

export default App
