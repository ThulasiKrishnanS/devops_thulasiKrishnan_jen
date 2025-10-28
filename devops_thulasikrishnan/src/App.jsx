import react ,{ useState } from "react";
export default function FeedbackCollector(){
    const [userdata,setuserdata]=useState({name:"",email:"",ratings:""});
    const [feedbacks, setFeedbacks] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [error, setError] = useState(null);
    
   const validateInput = (value) => { 
    if(value.trim() === ""){
        return "Feedback cannot be empty.";
    }   
    else if(value.length > 200){
        return "Feedback cannot exceed 200 characters.";
    }
    return null;
   };
   const handlesubmit = (e) => {
    e.preventDefault();
    const validationError = validateInput(inputValue);  
    if(validationError){
        setError(validationError);
        return;
    }
    setFeedbacks([...feedbacks, inputValue]);
    setInputValue("");
    setError(null);
   };   
   return(
    <div>
        <h2>Product Feedback Collector</h2>
        <form onSubmit={handlesubmit}>
            <input
             type="text"
             value={userdata.name}
                onChange={(e) => setuserdata({...userdata, name: e.target.value})}
                placeholder="Your Name"
            />
            <br />
            <input type="text"
             value={userdata.email}
                onChange={(e) => setuserdata({...userdata, email: e.target.value})}
                placeholder="Your Email"
            />
            <br />
            <select
             value={userdata.ratings}
             onChange={(e) => setuserdata({...userdata, ratings: e.target.value})}
            >
                <option value="">Rate your experience</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>
            <textarea
             value={inputValue}
             onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter your feedback here..."
            />
            <br />
            
            {error && <span style={{ color: "red" }}>{error}</span>}
            <br />
            <button type="submit">Submit Feedback </button>
            
        </form>
       
            
    </div>
   );
}
