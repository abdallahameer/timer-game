import { forwardRef, useImperativeHandle, useRef } from "react"
import { createPortal } from "react-dom"
const Result = forwardRef(function Overlay({target, remainningtime, reset}, ref){
    const dialog = useRef()
    const youLost = remainningtime <= 0
    const formatedRemainningTime = (remainningtime / 1000).toFixed(2)
    const scor = Math.round((1 - remainningtime / (target * 1000)) * 100)
    useImperativeHandle(ref, () => {
        return {
            open(){
                dialog.current.showModal()
            }
        }
    })
    return createPortal( <dialog ref={dialog} className="result-modal">
        {youLost && <h2>you Lost!</h2>}
        {!youLost && <h2>your score: {scor}</h2>}
        <p>the target time was <strong>{target}</strong></p>
        <p>you stoped the timer with <strong>{formatedRemainningTime} seconds left</strong></p>
        <form method="dialog" onSubmit={reset}>
            <button>Reset</button>
        </form>
    </dialog>, document.getElementById("modal")
    )
})


export default Result