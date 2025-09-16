import React, { useRef } from 'react'

const Display = ({setValue}) => {
    const num1Ref = useRef()
    const num2Ref = useRef()
    function handleEvent(e){
        e.preventDefault();
        const num1 = Number(num1Ref.current.value || 0);
        const num2 = Number(num2Ref.current.value || 0);
        switch(e.target.value){
            case '+':
                if(num1+num2 === 0){
                setValue('Zero');
                break;
            }
                setValue(num1+num2)
                break;
            case '-': 
            if(num1-num2 === 0){
                setValue('Zero');
                break;
            }
                setValue(num1-num2)
                break;
            
            case '*':
                if(num1*num2 === 0){
                    setValue('Zero');
                    break;
                }
                setValue(num1*num2)
                break;
            case '/':
                if(num1/num2 === 0){
                setValue('Zero');
                break;
            }
                setValue(num1/num2)
                break;
            default:
                console.log('')

        }
    }
  return (
    <form>
        <label htmlFor="num1">Numer1:</label>
        <input type="Number" id='num1' required ref={num1Ref}/>
        <br />
        <br />
        <label htmlFor="num2">Numer2:</label>
        <input type="Number" id='num2' required ref={num2Ref}/>
        <br />
        <br />
        <button type='submit' value={'+'} onClick={handleEvent}>+</button>
        <button type='submit' value={'-'} onClick={handleEvent}>-</button>
        <button type='submit' value={'*'} onClick={handleEvent}>*</button>
        <button type='submit' value={'/'} onClick={handleEvent}>/</button>
    </form>
  )
}

export default Display
