import { useId, type InputHTMLAttributes } from 'react';
import styles from './PublicField.module.css';

type PublicFieldProps=InputHTMLAttributes<HTMLInputElement>&{label:string;hint?:string;error?:string;fieldClassName?:string};
export default function PublicField({label,hint,error,id,className='',fieldClassName='',...props}:PublicFieldProps){
 const generatedId=useId(),fieldId=id||generatedId,hintId=hint?fieldId+'-hint':undefined,errorId=error?fieldId+'-error':undefined;
 const describedBy=[props['aria-describedby'],hintId,errorId].filter(Boolean).join(' ')||undefined;
 return <label className={[styles.field,fieldClassName].filter(Boolean).join(' ')} htmlFor={fieldId}>
  <span className={styles.label}>{label}</span>
  <input {...props} id={fieldId} className={[styles.control,className].filter(Boolean).join(' ')} aria-invalid={error?true:props['aria-invalid']} aria-describedby={describedBy}/>
  {hint&&<small className={styles.hint} id={hintId}>{hint}</small>}
  {error&&<span className={styles.error} id={errorId} role="alert">{error}</span>}
 </label>;
}
