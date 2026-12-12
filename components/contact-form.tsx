'use client';
import { useState, type FormEvent } from 'react';
import { products } from '../lib/catalog';
import { Icon } from './ui';

export function ContactForm() {
  const [pending,setPending] = useState(false);
  const [error,setError] = useState('');
  const [reference,setReference] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError('');
    const form = event.currentTarget;
    try {
      const response = await fetch('/api/contact', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'We could not save your enquiry. Please try again.');
      setReference(result.reference); form.reset();
    } catch (failure) { setError(failure instanceof Error ? failure.message : 'Something went wrong. Please try again.'); }
    finally { setPending(false); }
  }
  return <div className="contact-form">{reference ? <div className="contact-success" role="status" tabIndex={-1}><span className="empty-icon"><Icon name="check" size={30}/></span><h2>Your enquiry is saved.</h2><p>Reference: <strong>{reference}</strong></p><p>This preview saved your enquiry on this site’s server. Email delivery is not connected yet, so it has not been sent to a support inbox.</p><button className="button primary" onClick={() => setReference('')}>Ask another question</button></div> : <><h2>A note to Elastoflex.</h2><form onSubmit={submit}><div className="form-grid"><label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Full name"/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={150} placeholder="you@example.com"/></label></div><label>What can we help with?<select name="subject" required defaultValue=""><option value="" disabled>Choose a topic</option><option>Choosing a mattress</option><option>Delivery & orders</option><option>Returns & warranty</option><option>Something else</option></select></label><label>Which mattress? <span>(optional)</span><select name="product" defaultValue=""><option value="">Still exploring</option>{products.map(product => <option key={product.id} value={product.id}>{product.name}</option>)}</select></label><label>Your message<textarea name="message" required minLength={10} maxLength={3000} rows={5} placeholder="A little about what you need…"/></label>{error && <p className="form-error" role="alert">{error}</p>}<p className="form-preview-note">Preview form: enquiries are stored on this site’s server. Email delivery is not connected yet. Please leave out payment details or sensitive information.</p><button className="button primary full-width" disabled={pending} type="submit">{pending?'Saving your enquiry…':'Save enquiry'}<Icon name="chevron" size={17}/></button></form></>}</div>;
}
