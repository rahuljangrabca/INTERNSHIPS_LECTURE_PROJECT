// /* eslint-disable no-unused-vars */
// import { useState } from 'react'

// export default function App() {
//   const [counter, setCounter] = useState(0)

//   return (
//     <>
//       <div>
//              <h1 className='text-3xl border -2 border-blue-500 p-4 rounded-lg'>Hello world</h1>
//              <h1>{counter}</h1>
//              <button  className="p-3 m-3 bg-green-400" onClick={() => setCounter(counter + 1)}>Increment</button>
//              <button className="p-3 m-3 bg-red-400" onClick={() => setCounter(counter - 1)}>Decrement</button>
//         </div>
 
     
//     </>
//   )
// }

// import React, { useState } from 'react';

// const App = () => {
//   const [counter, setCounter] = useState('blue');

//   return (
//     <div>
//       style={{
//         backgroundColor: counter,
//         height : '100vh',
//         width : '100vw'
        
//       }}

//       <h1 className="text-3xl" > color picker </h1>
//       <button className='p-3 m-3 bg-green-800' onClick={() => setCounter('blue')}>Blue</button>

//             <button className='p-3 m-3 bg-red-800' onClick={() => setCounter('blue')}>Blue</button>

//                   <button className='p-3 m-3 bg-blue-800' onClick={() => setCounter('blue')}>Blue</button>
//                         <button className='p-3 m-3 bg-black-800' onClick={() => setCounter('blue')}>Blue</button>
//                               <button className='p-3 m-3 bg-blue-200' onClick={() => setCounter('blue')}>Blue</button>
//                                     <button className='p-3 m-3 bg-red-400' onClick={() => setCounter('blue')}>Blue</button>
//       {/* <li>My favourite color is {counter}</li>
//       <button
//         className={`bg-${counter} p-3 m-3 bg-blue-600 `}
//         onClick={() => setCounter('red')}
//       >
//         Change Color
//       </button> */}
//     </div>
//   );
// };

// export default App;

// import React, { useState } from 'react';

// const App = () => {
//   const [color, setColor] = useState('blue');

//   return (
//     <div
//       style={{
//         backgroundColor: color,
//         height: '100vh',
//         width: '100vw',
//       }}
//       className="flex flex-col justify-center items-center"
//     >
//       <h1 className="text-3xl font-bold text-white mb-6">🎨 Color Picker</h1>

//       <div className="flex flex-wrap justify-center">
//         <button className="p-3 m-3 bg-blue-600 text-white rounded" onClick={() => setColor('blue')}>
//           Blue
//         </button>
//         <button className="p-3 m-3 bg-red-600 text-white rounded" onClick={() => setColor('red')}>
//           Red
//         </button>
//         <button className="p-3 m-3 bg-green-600 text-white rounded" onClick={() => setColor('green')}>
//           Green
//         </button>
//         <button className="p-3 m-3 bg-black text-white rounded" onClick={() => setColor('black')}>
//           Black
//         </button>
//         <button className="p-3 m-3 bg-yellow-400 text-black rounded" onClick={() => setColor('yellow')}>
//           Yellow
//         </button>
//         <button className="p-3 m-3 bg-purple-500 text-white rounded" onClick={() => setColor('purple')}>
//           Purple
//         </button>
//          <button className="p-3 m-3 bg-yellow-900 text-white rounded" onClick={() => setColor('brown')}>
//           brown
//         </button>
//         <button className="p-3 m-3 bg-blue-950 text-white rounded" onClick={() => setColor('blue')}>
//           blue
//         </button>
//         <button className="p-3 m-3 bg-purple-800 text-white rounded" onClick={() => setColor('purple')}>
//           purple
//         </button>
//       </div>
//     </div>
//   );
// };

// export default App;


// import React, { useEffect, useState } from 'react';

// const App = () => {
//   const [data, setdata] = useState([]);

//   const getData = async () => {
//     try {
//       const response = await fetch('https://fakestoreapi.com/products');
//       const rec = await response.json(); 
//       console.log(rec, "******rec******"); 
//       setdata(rec); 
//     } catch (error) {
//       console.log(error.message); 
//     }
//   };

//   useEffect(() => {
//     getData();
//   }, []);

//   return (
//     <div>
//       <h1>Fetched Posts:</h1>
//       {data.map((each) => (
//         <div key={each.id}>
//           <h3>{each.title}</h3>
//           <p>{each.id}</p>
//              <img
//               src={each.image}
//               alt={each.title}
//               style={{  width: '100px', height: '100px', objectFit: 'contain', justifyContent:'space-between', alignItems:'center', }}
//             />

//         </div>
//       ))}
//     </div>
//   );
// };


// export default App;


import React, { useEffect, useState } from 'react';

const App = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');

  const getProducts = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);


  const filteredProducts = products.filter((each) =>
    each.title.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div style={{ padding: '10px', justifyContent: 'center', alignItems: 'center'}}>

      <h1 style={{fontSize:'30px',color:'blue'}}>Flipkart</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '10px',
          width: '20%',
          marginBottom: '20px',
          fontSize: '20px',
          borderRadius: '5px',
          border: '1px solid black',
          justifyContent:'flex-end',
          alignItems:'flex-end',
          display:'flex'
        }}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '10px',
        }}
      >
        {filteredProducts.map((each) => (
          <div
            key={each.id}
            style={{
              height:'500px',
              width:'300px',
              border: '2px solid #ccc',
              padding: '5px',
              borderRadius: '20px',
              textAlign: 'center',
              background: '#f8f8f8',
            }}
          >
            <img
              src={each.image}
              alt={each.title}
              style={{ height:'75%', width:'100%', objectFit: 'contain', alignItems:'center',justifyContent:'center'}}
            />
            <h4 style={{ fontSize: '14px', height: '50px', overflow: 'hidden' }}>
              {each.title}
            </h4>
            <p style={{ fontWeight: 'bold' }}>₹ {each.price}</p>
            <button className='p-3 m-3 bg-blue-200'>Buy Now{each.buy}</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;