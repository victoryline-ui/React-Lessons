Heto ang kumpletong Master Reference Guide ng LAHAT ng napag-aralan natin, kasama ang kung paano sila nagkakasama-sama at ang mga Best Practices sa React development:
1. Ang Bawat Pundasyon (Core Concepts)
📄 JSX (JavaScript XML)
 * Ano ito: Ang syntax para makapagsulat ng mukhang HTML sa loob ng JavaScript (.jsx).
 * Paano gumagana: Kino-convert ito ng Babel papuntang totoong document.createElement() sa JavaScript.
 * Tandaan: Kailangang may 1 Root Container (<div> o <>...</>), className sa halip na class, at nakaloob sa curly braces {} ang mga JS variables.
📦 Props (Properties)
 * Ano ito: Data na ipinapasa mula sa Parent Component papunta sa Child Component (parang arguments sa function).
 * Tandaan: Ang Props ay Read-Only (Immutable). Hindi pwedeng direktang palitan ng Child component ang natanggap nitong props.
🧠 State (useState)
 * Ano ito: Ang memory o storage ng isang component para sa data na pwedeng magbago.
 * Paano gumagana:
   const [data, setData] = useState(initialValue)

 * Tandaan: Bawat beses na tawagin ang setData(), awtomatikong nag-re-render ang component para i-update ang mukha ng UI sa screen.
💾 LocalStorage Integration
 * Ano ito: Storage ng browser para manatili ang data kahit i-refresh o isara ang tab.
 * Dalawang Katambal na JSON Functions:
   * JSON.stringify(object) \rightarrow Ginagawang text/string ang JS Object/Array bago i-save (localStorage.setItem()).
   * JSON.parse(string) \rightarrow Binabalik sa JS Object/Array ang text pagka-get (localStorage.getItem()).
🔀 Conditional Rendering (3 Ways)
Ang paraan ng pagpili kung anong UI ang ipapakita sa screen batay sa condition (halimbawa: loading o error):
 * Nested Ternary (? :) \rightarrow Inline sa loob ng JSX.
 * Standard JS if / else \rightarrow Sa labas ng return () gamit ang variable (e.g., let content).
 * Vanilla JS Way \rightarrow Manual DOM update gamit ang .innerHTML (walang React).
⚡ Side Effects & API Fetching (useEffect)
 * Ano ito: Hook na nagpapatakbo ng code pagkatapos mai-render ang component sa screen (halimbawa: pag-fetch ng data sa server).
 * Dependency Array [] Mechanics:
   * [] (Empty): Isang beses lang tatakbo sa page load. Ito ang gamit sa API Fetching para maiwasan ang Infinite Loop.
   * [variable]: Tatakbo sa page load AT sa tuwing magbabago ang value ng variable (e.g., search queries, filters).
   * Walang []: Tatakbo sa BAWAT re-render (delikado!).
🛡️ Modern Async/Await & Error Handling
Ang malinis na paraan ng pakikipag-usap sa APIs:
try {
  const response = await fetch("https://...")
  const data = await response.json()
  setdData(data)
} catch (error) {
  console.log("Error:", error)
} finally {
  setLoading(false) // Tinitiyak na mag-o-off ang loading indicator
}

🛠️ Essential JavaScript Helpers
 * Optional Chaining (?.): Halimbawa: user?.name. Pinipigilan ang white-screen crash habang null pa ang data.
 * Array .map(): Ginagamit para mag-loop sa listahan at gawan ng JSX card ang bawat item.
 * key Prop: Unique ID (e.g., key={user.id}) na kailangan ni React sa .map() para ma-track ang mga cards sa listahan.
2. Paano Sila Nagkakasama-sama (The Whole Picture)
Kapag pinagsama-sama natin ang lahat sa isang totoong React application, ganito ang nagiging lifecycle flow:
[ STEP 1: INITIAL STATE ]
  • useState(null) para sa single data, O useState([]) para sa array list.
  • useState(true) para sa loading indicator.
  • Output: Ang UI ay nagpapakita ng "Loading..." gamit ang Conditional Rendering.

       │
       ▼
[ STEP 2: TRIGGER EFFECT ]
  • Babasahin ni React ang useEffect sa unang render dahil sa empty array [].
  • Tatakbo ang async function para mag-fetch sa API gamit ang try/catch/finally.

       │
       ▼
[ STEP 3: STATE UPDATE & ERROR HANDLING ]
  • kapag SUCCESS -> Isasaksak ang nakuha sa API papuntang useState (setData/setUsers).
  • kapag ERROR   -> Sasaluhin ng catch block.
  • FINALLY block -> Magse-setLoading(false) para sabihing tapos na ang request.

       │
       ▼
[ STEP 4: RE-RENDER WITH DATA ]
  • Dahil nagbago ang State, mag-re-render ang component.
  • Gamit ang Optional Chaining (data?.name) o Array .map() (users.map()),
    mapapalitan ang "Loading..." ng totoong cards sa screen!

3. Best Practices Checklist
 * Pumili ng tamang Initial State:
   * Single Object \rightarrow useState(null)
   * Array / Listahan \rightarrow useState([]) (Para hindi mag-crash ang .map())
 * Laging maglagay ng [] sa useEffect sa Fetching: Huwag na huwag itong kalimutan para maiwasan ang Infinite Loop.
 * Laging gumamit ng try/catch/finally: Huwag kalimutang ilagay ang setLoading(false) sa finally block para siguradong mawawala ang loading state.
 * Gamitin ang Optional Chaining (?.): Iwasan ang pagbasa ng property sa null o undefined state.
 * Gamitin ang key prop sa .map(): Laging maglagay ng unique identifier tulad ng key={item.id} kapag nag-ro-render ng array.
 * Mas malinis na Conditional Rendering: Mas mainam gamitin ang Standard if/else sa labas ng return () kapag humahaba ang logic kaysa maging magulo ang ternary operators.
Pwede mo ring kopyahin o i-save itong kabuuang buod sa iyong GitHub notes! Ready ka na ba sa sunod nating hakbang pagkaharap mo sa PC/editor mo?


-----------------9/27/2026---------------

Master Reference Guide Review: Natapos natin ang buong buod at best practices ng JSX, Props, useState, LocalStorage, Conditional Rendering, at useEffect.

useState([]) vs useState(null): Malinaw na kung bakit kailangang empty array ([]) kapag listahan ang kukunin para maiwasan ang white-screen crash at .map() error.

The 3 API Stages: Naipaliwanag at naisulat mo ang conditional logic para sa:

Loading Stage (loading === true)

Empty/No Result Stage (users.length === 0)

Success Stage (users.map(...))

useEffect & Dependency Array Mechanics: Napatunayan mo kung bakit kailangang empty array ([]) lang ang ilagay para maiwasan ang infinite loop at maiwasan ang ReferenceError.

Practical Application: Napatakbo mo sa local editor mo ang kumpletong Array Fetching component (UserList.jsx) na kumukuha ng totoong data mula sa JSONPlaceholder API.


---------------------10/2/2026--------------

SHORT RECAP: WHAT YOU LEARNED TODAY
WHAT WE BUILT:
Naka-build tayo ng Live Search & Filter sa ibabaw ng ating API User List!
WHERE THE CODE COMES FROM:
React: useState("") (memory ng search keyword).
JSX / HTML: <input />, value={searchTerm}, at onChange.
Vanilla JavaScript: .filter(), .toLowerCase(), at .includes().
Browser Web API: fetch() (para sa initial data retrieval).
VANILLA JS CONNECTION:
Sa Vanilla JS, mag-a-attach ka ng addEventListener('input') at manwal na magso-swap ng innerHTML.
Sa React, papalitan mo lang ang State (setSearchTerm), at React itself na ang bahalang mag-re-render at mag-filter ng UI!


-----------------------10-8-2026----------------------

// ─────────────────────────────────────────────────────────────
// 1. DITO TAYO NAGMUMULA: DALAWA ANG STATE PARA SA EDIT
// ─────────────────────────────────────────────────────────────
const [editingId, setEditingId] = useState(null) // Taga-tanda kung SINO ang ina-edit (null = wala)
const [editText, setEditText] = useState("")     // Taga-hawak ng TEXT na tina-type sa input box

// ─────────────────────────────────────────────────────────────
// 2. HANDLER: KAPAG PININDOT ANG "✏️ EDIT" BUTTON
// ─────────────────────────────────────────────────────────────
const startEditing = (user) => {
  setEditingId(user.id)  // Ino-ON ang edit mode para sa ID na ito (halimbawa: ID #1)
  setEditText(user.name) // Lalagyan ng lumang pangalan ("Juan") ang input box para di blanko
}

// ─────────────────────────────────────────────────────────────
// 3. HANDLER: KAPAG PININDOT ANG "💾 SAVE" BUTTON
// ─────────────────────────────────────────────────────────────
const saveEdit = (idToUpdate) => {
  // Iniikot natin ang bawat user sa array
  const updatedUsers = users.map((user) => {
    if (user.id === idToUpdate) {
      // Kumuha ng kopya ng lumang user, pero PALITAN ang `name` ng bagong `editText`
      return { ...user, name: editText }
    }
    // Kapag HINDI ito ang ina-edit, ibalik lang ang dating user nang walang bago
    return user
  })

  setUsers(updatedUsers) // Ino-update ang main state ng array
  setEditingId(null)    // BINABALIK SA NULL para MANG-OFF ang edit mode at MANG-RESET
}

---------------new editing example ------------------
<img width="554" height="395" alt="image" src="https://github.com/user-attachments/assets/ce4107cf-b786-43f8-93ea-a42eb15519a3" />
<img width="713" height="847" alt="image" src="https://github.com/user-attachments/assets/0e01e959-9397-4496-97f9-6acd371a44b6" />
<img width="701" height="859" alt="image" src="https://github.com/user-attachments/assets/2cff8c84-1782-428c-b265-1d68bccad616" />
<img width="826" height="857" alt="image" src="https://github.com/user-attachments/assets/3ef70946-be69-4933-a2b4-bba9f9532bdf" />

// =========================================================
// FILE 1: PostItem.jsx (Ang Pinagmulan ng ID)
// =========================================================
const PostItem = ({ user, handleDlt, handleEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(user.title);

  const handleSave = () => {
    if (!editTitle.trim()) return;
    
    // [HAKBANG A]: Hawak ng PostItem ang sarili niyang `user` object (hal. user.id = 3).
    // Pinapadala niya ang `3` pataas sa `handleEdit` ng PostBrain!
    handleEdit(user.id, editTitle); 
    
    setIsEditing(false);
  };

  return (
    <li>
      {isEditing ? (
        <div>
          <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <>
          <Link to={`/posts/${user.id}`}>{user.title}</Link>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => handleDlt(user.id)}>Delete</button>
        </>
      )}
    </li>
  );
};


// =========================================================
// FILE 2: PostBrain.jsx (Ang Taga-Salo at Taga-Compare)
// =========================================================
const PostBrain = () => {
  const [post, setPost] = useState([]);

  // [HAKBANG B]: Dito sinasalo ng parameter na `id` ang pinadalang `user.id` (3)!
  const handleEdit = async (id, newTitle) => {
    await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle }),
    });

    // [HAKBANG C]: Iniikot ang buong `post` array.
    // Bawat ikot, ang `item` ay isang post sa listahan (item #1, #2, #3...)
    // Dito nagtatagpo ang dalawa: `item.id` (galing sa array) === `id` (pinadala ng PostItem)!
    setPost(
      post.map((item) =>
        item.id === id ? { ...item, title: newTitle } : item
      )
    );
  };

  return (
    <ul>
      {/* [PINAGMULAN NG `user`]: Dito unang binigay ni PostBrain ang bawat `user` sa PostItem */}
      {post.map((user) => (
        <PostItem
          key={user.id}
          user={user}
          handleDlt={handleDlt}
          handleEdit={handleEdit}
        />
      ))}
    </ul>
  );
};



// ─────────────────────────────────────────────────────────────
// 4. JSX: ANG DECISION POINT SA SCREEN (TERNARY OPERATOR)
// ─────────────────────────────────────────────────────────────
{filteredUsers.map((user) => {
  // Bawat ikot sa map(), nagtatanong tayo: "Ito ba ang user na kasalukuyang ina-edit?"
  const isEditing = user.id === editingId

  return (
    <div key={user.id}>
      {isEditing ? (
        // 🟡 EDIT VIEW: Lalabas LANG kapag `isEditing === true`
        <>
          <input 
            type="text" 
            value={editText} 
            onChange={(e) => setEditText(e.target.value)} // Ino-update si `editText` habang nagta-type
          />
          <button onClick={() => saveEdit(user.id)}>💾 Save</button>
          <button onClick={() => setEditingId(null)}>❌ Cancel</button>
        </>
      ) : (
        // 🔵 NORMAL VIEW: Lalabas kapag `isEditing === false` (default status)
        <>
          <span>{user.name}</span>
          <button onClick={() => startEditing(user)}>✏️ Edit</button>
          <button onClick={() => deleteTodos(user.id)}>🗑️ Delete</button>
        </>
      )}
    </div>
  )
})}


explaination about for crud
https://chatgpt.com/share/6ac795e5-b718-83ec-9b51-3925d5a13493





/* =========================================================
   1. STATES (useState)
   - Ang memory box ng ating React Application.
   ========================================================= */

// Taga-hawak ng array mula sa API o database
const [users, setUsers] = useState([])

// Taga-hawak ng tina-type sa search input
const [searchTerm, setSearchTerm] = useState("")

// Taga-hawak ng input field para sa pag-add ng bagong item
const [newName, setNewName] = useState("")

// Taga-tanda kung SINO ang kasalukuyang ina-edit (null kapag wala)
const [editingId, setEditingId] = useState(null)

// Taga-hawak ng bagong text habang nag-e-edit
const [editText, setEditText] = useState("")

// Status states para sa UI feedback
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


/* =========================================================
   2. DATA FETCHING (useEffect + fetch + async/await)
   - Kusa at isang beses lang tumatakbo pag-load ng page.
   ========================================================= */

useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await fetch("https://jsonplaceholder.typicode.com/users")
      
      if (!response.ok) {
        throw new Error("Mali ang pag-fetch ng data!")
      }

      const data = await response.json()
      setUsers(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  fetchData()
}, []) // Empty dependency array [] = tumatakbo lang nang ISANG BESES


/* =========================================================
   3. SEARCH & FILTER PATTERN (.filter + toLowerCase + includes)
   - Inaayos ang listahan ayon sa tina-type sa search bar.
   ========================================================= */

const filteredUsers = users.filter((user) => {
  const maliitNaPangalan = user.name.toLowerCase()
  const maliitNaSearch = searchTerm.toLowerCase()
  
  return maliitNaPangalan.includes(maliitNaSearch)
})


/* =========================================================
   4. CREATE / ADD ITEM PATTERN (Spread Operator [...array, newItem])
   - Nagpapasok ng bagong object nang hindi mino-mutate ang lumang array.
   ========================================================= */

const addUser = (e) => {
  e.preventDefault() // Pinipigilan ang auto-refresh ng form
  if (!newName.trim()) return // Hinaharang ang bakanteng input

  const newUser = {
    id: Date.now(), // Unique ID generator
    name: newName
  }

  // Kinokopya ang lumang users (...users) at idinadagdag ang newUser
  setUsers([...users, newUser])
  setNewName("") // Nililinis ang input box pagkatapos mag-add
}


/* =========================================================
   5. DELETE ITEM PATTERN (.filter + Not Equal Operator !==)
   - Tinatapon lang ang kaparehong ID, itinitira ang iba.
   ========================================================= */

const deleteUser = (idToDelete) => {
  setUsers(users.filter((user) => user.id !== idToDelete))
}


/* =========================================================
   6. UPDATE / EDIT ITEM PATTERN (2-Step Process)
   ========================================================= */

// STEP 1: Pindutin ang "Edit" Button para mag-ON ang Edit Mode
const startEditing = (user) => {
  setEditingId(user.id) // Itinatabi ang ID ng napiling tao
  setEditText(user.name) // Itinatabi ang kasalukuyang pangalan sa input
}

// STEP 2: Pindutin ang "Save" Button para palitan ang object sa array
const saveEdit = (idToUpdate) => {
  const updatedList = users.map((user) => {
    if (user.id === idToUpdate) {
      // Kinokopya ang lumang user object at pinalalitan lang ang name
      return { ...user, name: editText }
    }
    return user // Kapag hindi kapareho ang ID, nananatiling pareho
  })

  setUsers(updatedList)
  setEditingId(null) // Ibina-balik sa null para mag-OFF ang edit mode
}

// CANCEL EDIT ACTION:
// <button onClick={() => setEditingId(null)}>❌ Cancel</button>


/* =========================================================
   7. CONDITIONAL RENDERING & TERNARY OPERATOR IN JSX
   - Ang Switch Button para sa Edit View vs Normal View.
   ========================================================= */

{filteredUsers.map((user) => {
  // Sinu-suri kung ang kasalukuyang user ang ina-edit
  const isEditing = user.id === editingId

  return (
    <div key={user.id}>
      {isEditing ? (
        /* EDIT VIEW (Lalabas kapag True / isEditing === true) */
        <>
          <input 
            value={editText} 
            onChange={(e) => setEditText(e.target.value)} 
          />
          <button onClick={() => saveEdit(user.id)}>💾 Save</button>
          <button onClick={() => setEditingId(null)}>❌ Cancel</button>
        </>
      ) : (
        /* NORMAL VIEW (Lalabas kapag False / isEditing === false) */
        <>
          <span>{user.name}</span>
          <button onClick={() => startEditing(user)}>✏️ Edit</button>
          <button onClick={() => deleteUser(user.id)}>🗑️ Delete</button>
        </>
      )}
    </div>
  )
})}



/* =========================================================
   1. ARRAY DESTRUCTURING & COMPONENT IMPORT/EXPORT
   - Paano natin kinukuha ang React Tools tulad ng useState.
   ========================================================= */

// Named Import (Gamit ang curly braces {})
import { useState, useEffect } from "react"

// Default Export (Para magamit ang component sa ibang file)
export default function UserApp() {
  // Array Destructuring: useState returns [currentValue, setterFunction]
  const [data, setData] = useState([])
  return <div>App</div>
}


/* =========================================================
   2. IMMUTABILITY & SPREAD OPERATOR (...)
   - Bawal baguhin nang direkta (mutate) ang Array o Object sa React.
   - Kailangan laging GUMAWA NG BAGO gamit ang Spread Operator.
   ========================================================= */

// BAD / MALI (Direct Mutation):
// users.push(newUser) -> HINDI mag-re-render ang React!

// GOOD / TAMA (Immutable Update):
const newArray = [...users, newUser] // Kopya ng lumang array + bagong item
const newObject = { ...user, name: "New Name" } // Kopya ng lumang object + bagong property


/* =========================================================
   3. ARROW FUNCTIONS & INLINE EVENT HANDLERS
   - Paggamit ng ES6 Arrow Functions () => {} sa React events.
   ========================================================= */

// Kapag HINDI kailangan ng argument:
<button onClick={handleClick}>Click Me</button>

// Kapag KAILANGAN ng argument (kailangan ng arrow function wrapper):
<button onClick={() => deleteUser(user.id)}>Delete</button>


/* =========================================================
   4. CONTROLLED INPUTS & EVENT OBJECT (e)
   - Ang nagpapatakbo sa Single Source of Truth sa forms.
   ========================================================= */

// Ang 'e' ay ang Event Object na nanggagaling sa browser
const handleInputChange = (e) => {
  console.log(e.target.name)  // Pangalan ng input box
  console.log(e.target.value) // Mismong tina-type ng user
}


/* =========================================================
   5. KEYS IN LISTS (map + key prop)
   - Sinisiguro nito na kilala ng React kung aling element ang nagbago,
     naidagdag, o nabura sa DOM.
   ========================================================= */

{users.map((user) => (
  // MAHALAGA: Ang 'key' ay dapat ilagay sa pinaka-labas na tag sa loob ng .map()
  <div key={user.id}>
    <p>{user.name}</p>
  </div>
))}


/* =========================================================
   6. SHORT-CIRCUIT EVALUATION (&& Operator)
   - Mabilisang Conditional Rendering kung WALANG 'else' branch.
   ========================================================= */

// Lalabas lang ang <p> kapag TRUE si isLoading
{isLoading && <p>Nag-lo-load pa ang data...</p>}

// Lalabas lang kapag may laman ang error
{error && <p className="error-text">{error}</p>}


------------------------11-1-2026--------------------
recap lang for all 

------------------------11-7-2026----------------

-------------------------11-8-2026------------------
guamwa ako ng add 
-----------------------11-9-2026-----------------
🎬 PHASE 1: Ang Pagpindot sa [EDIT] Button (Pagpasok sa Edit Mode)Unang-una mong pipindutin ang Edit button sa Normal Mode.JavaScript<button onClick={() => {
  seteditId(user.id)      // 1. Kinuha ang ID!
  seteditText(user.name)  // 2. Kinuha ang lumang pangalan!
}}>
  Edit
</button>
Wala pa si saveEdit dito! Ang nangyayari pa lang: kinukuha ang user.id at itinabi sa editId state.Dahil nagbago ang editId, mag-re-render agad si React.Pumasok si React sa Ternary Operator at nakitang TRUE na (editId === user.id).Nagbago ang screen: Lumabas ang <input> (na may panimulang text via seteditText) at ang [Save] button!✏️ 

PHASE 2: Ang Pag-type sa Input BoxHabang nagta-type ka ng bagong pangalan:
JavaScript
<input 
  value={edittext} 
  onChange={(e) => seteditText(e.target.value)} 
/>

Habang nagpindot ka ng mga letra sa keyboard, pinalitan ni onChange ang laman ni edittext (halimbawa, mula "Pedro" naging "Pedro Penduko")

.💾 PHASE 3: Ang Pagpindot sa [SAVE] Button (Dito na papasok si saveEdit!)Ngayong tapos ka na mag-type, pipindutin mo na ang Save button:JavaScript
<button onClick={() => saveEdit(user.id)}>Save</button>
DITO PA LANG PAPASOK SI saveEdit!Ipinasa ng Save button ang user.id sa saveEdit(idToUpdate).Sa loob ng saveEdit, iikot si users.map():Kapag nag-match ang user.id === idToUpdate, babaguhin ang name gamit ang binuong edittext.Pagkatapos papalitan ang listahan (setuser), itatawag ang seteditId(null).Dahil naging null na uli si editId, babalik si React sa Ternary Operator. Dahil null === user.id is FALSE, kusang mawawala ang input box at babalik sa Normal Mode (Colon :) na may bagong pangalan na!

<img width="841" height="259" alt="image" src="https://github.com/user-attachments/assets/7f89df8c-2f07-4743-9eb3-1dd7b0fc2c81" />

-------------------------------------- 11-11-2026--------------------------
<img width="609" height="782" alt="image" src="https://github.com/user-attachments/assets/3f6f2bb0-53af-45b3-bc8a-8d7febf807cb" />
<img width="642" height="693" alt="image" src="https://github.com/user-attachments/assets/98f22824-dd03-4b8e-9d84-ffddea005c1f" />
<img width="627" height="699" alt="image" src="https://github.com/user-attachments/assets/14b15cdc-4004-4da7-9a9b-6a6d54d19e19" />
<img width="612" height="356" alt="image" src="https://github.com/user-attachments/assets/861e1a6d-1a31-463e-b5e5-724673a028a8" />

--------------------------------------11-12-2026-----------------------
ongoing sa grocery list kulang nalang 
----------------------------------12-12-2026--------------------------
tamang review lang


--------------------------------11-17-2026---------------------
this is for Postlist.jsx 
<img width="633" height="826" alt="image" src="https://github.com/user-attachments/assets/8c45876e-85d0-462c-8870-4e4767295301" />

---------------------------------11-24-2026---------
recap and review for new lesson

-------------------------------11-26-2026---------------------
<img width="969" height="675" alt="image" src="https://github.com/user-attachments/assets/aa70eca3-6c03-42da-8fe9-2ca2b8133190" />
<img width="835" height="847" alt="image" src="https://github.com/user-attachments/assets/8408f112-5c29-4ccf-8e67-ffbf3a3ac71f" />
<img width="785" height="670" alt="image" src="https://github.com/user-attachments/assets/b79a1b47-fc9e-4c98-b8f1-5d2caf17c79f" />
<img width="730" height="523" alt="image" src="https://github.com/user-attachments/assets/165f47bc-05a3-45e5-b5a8-8e065f69495d" />
<img width="622" height="755" alt="image" src="https://github.com/user-attachments/assets/3e67bd8c-2fa5-4c7d-8603-6be49ce6173b" />


<img width="825" height="803" alt="image" src="https://github.com/user-attachments/assets/d74a7cb8-5e03-4bac-9548-5b1422be2ce7" />
<img width="786" height="724" alt="image" src="https://github.com/user-attachments/assets/3b080bb9-7e5e-476c-b74a-716e6f37cab3" />
<img width="674" height="653" alt="image" src="https://github.com/user-attachments/assets/495c63c8-e54b-4785-98bd-19fbc2427e67" />
<img width="835" height="622" alt="image" src="https://github.com/user-attachments/assets/da9fb3e0-06a8-4f81-bc7f-3ef568d8eaab" />


------------------------12-3-2026-------------------
useContext
<img width="506" height="559" alt="image" src="https://github.com/user-attachments/assets/55c105d0-6259-44b7-abcb-a3acce96ea16" />
<img width="680" height="472" alt="image" src="https://github.com/user-attachments/assets/19e09398-b7aa-4133-bd63-79a402a92a33" />
<img width="701" height="439" alt="image" src="https://github.com/user-attachments/assets/2345658c-f3e4-4c47-aafa-77a01bf6ee11" />



----------------------12-5-2026----------------------
custom hook



---------------------12-7-2026------------------
<img width="635" height="378" alt="image" src="https://github.com/user-attachments/assets/6dabb2a8-050a-482f-a807-6abffdc4cac3" />
<img width="809" height="729" alt="image" src="https://github.com/user-attachments/assets/028f308d-2cd4-4b1c-92aa-48ea1223d238" />
<img width="875" height="685" alt="image" src="https://github.com/user-attachments/assets/5d962a2d-81e8-4737-a215-559e773d5cbd" />
<img width="739" height="496" alt="image" src="https://github.com/user-attachments/assets/d963755a-0384-4016-85bf-e355353e8c02" />


-------------------------------------------------------------------------------------------------------------------------------[React Connection & Architecture Cheat Sheet.pdf](https://github.com/user-attachments/files/35952583/React.Connection.Architecture.Cheat.Sheet.pdf)
[ReactCheatSheet.docx](https://github.com/user-attachments/files/35952568/ReactCheatSheet.docx)






-----------------DONE---------
<img width="604" height="313" alt="image" src="https://github.com/user-attachments/assets/85a4ff28-16e3-4a88-b09d-36c4960aee70" />


