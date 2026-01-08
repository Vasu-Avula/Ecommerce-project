import React from 'react'
export default function Form()
{
    let [items,setItems]= React.useState([])
    let allItems=items.map(a=><p key={a}>{a}</p>)
    let [recipeShown,setRecipeShown]= React.useState(false)
   

    function addItems(formData)
    {
      setItems(prevItem=>[...prevItem,
        formData.get('ingredient')])
    }
    function show()
    {
        setRecipeShown(prevShown=>!prevShown)
    }
    
    return(
       <main>
        <form action={addItems} className="add-form">
            <input 
            placeholder="e.g. Salt"
            name ='ingredient'
            />
            <button > Add Ingredient</button>
        </form>
        {allItems.length ?
        <section>
            <h2> Ingredients on hand :</h2>
            <ul>
                {allItems}
            </ul>
            {allItems.length > 3 &&
            <div>
                <h4>Ready for the Recipe</h4>
                <button onClick={show}>{recipeShown? "Hide":"Show"} Recipe</button> 
                {recipeShown &&
          <p> This is the recipe that you can mad ewith the following ingredients{allItems} </p>}
            </div>
            }
    
        </section>:<h4>Add the ingredient</h4>
        
           
}
       </main>
    )
}