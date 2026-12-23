import React from "react";
import { useEffect, useMemo, useState } from 'react';
import { Link, Routes, Route, useParams, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, ArrowUpRight, Heart, SlidersHorizontal } from 'lucide-react';
import { fallbackProducts } from './data/fallbackProducts';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const money = (n) => `$${Number(n).toFixed(2)}`;

function Header({ count }) {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    <nav className={`nav-left ${open ? 'nav-open' : ''}`}><Link to="/shop">SHOP</Link><a href="#story">ABOUT</a><a href="#edit">THE EDIT</a></nav>
    <Link className="wordmark" to="/">lushé<span>.</span></Link>
    <nav className="nav-right"><button className="text-button" onClick={() => document.getElementById('catalog-search')?.focus()}><Search size={16}/> SEARCH</button><Link to="/account">ACCOUNT</Link><Link to="/cart" className="cart-link"><ShoppingBag size={17}/> BAG ({count})</Link></nav>
  </header>;
}

function ProductCard({ product, add, index }) {
  const [liked, setLiked] = useState(false);
  return <article className="product-card">
    <Link to={`/product/${encodeURIComponent(product._id || product.name)}`} className="product-image-wrap">
      <img loading="lazy" src={product.image} alt={product.name} onError={(e)=>{e.currentTarget.src='https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80'}}/>
      {product.featured && <span className="product-label">BESTSELLER</span>}
      <button className={`heart ${liked?'liked':''}`} aria-label="Save product" onClick={(e)=>{e.preventDefault();setLiked(!liked)}}><Heart size={17} fill={liked?'currentColor':'none'}/></button>
      <button className="quick-add" onClick={(e)=>{e.preventDefault();add(product)}}>ADD TO BAG <span>+</span></button>
    </Link>
    <div className="product-meta"><div><h3>{product.name}</h3><p>{product.shade || product.type}</p></div><strong>{money(product.price)}</strong></div>
  </article>;
}

function Home({ products, add }) {
  return <>
    <section className="hero">
      <img src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=2000&q=90" alt="Warm toned beauty products" />
      <div className="hero-overlay"></div><div className="hero-copy"><p className="eyebrow">THE EVERYDAY BEAUTY EDIT</p><h1>Beauty, <em>softly.</em></h1><p>Considered colour. Effortless ritual.</p><Link className="button button-light" to="/shop">SHOP THE COLLECTION <ArrowUpRight size={15}/></Link></div>
      <span className="hero-note">01 / 04 — THE NEW NEUTRALS</span>
    </section>
    <section className="category-strip" id="edit">{['ALL BEAUTY','LIPS','COMPLEXION','EYES','SETS'].map((c,i)=><Link key={c} to={i===0?'/shop':`/shop?category=${['All','Lips','Face','Eyes','Sets'][i]}`} className={i===0?'active':''}>{c}</Link>)}</section>
    <section className="section product-section"><div className="section-heading"><div><p className="eyebrow">THE CULT FAVOURITES</p><h2>Most <em>wanted.</em></h2></div><Link className="under-link" to="/shop">SHOP ALL 30 <ArrowUpRight size={16}/></Link></div>
      <div className="product-grid featured-grid">{products.slice(0,4).map((p,i)=><ProductCard key={p._id||p.name} product={p} add={add} index={i}/>)}</div>
    </section>
    <section className="match-section" id="story"><div className="match-image"><img src="https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=1100&q=85" alt="Beauty editorial close-up"/></div><div className="match-copy"><p className="eyebrow">YOUR SKIN, YOUR STORY</p><h2>Find your<br/><em>kind of glow.</em></h2><p>Thoughtful formulas. Shades that feel like you. A little ritual, entirely your own.</p><Link className="button button-dark" to="/shop?category=Face">EXPLORE COMPLEXION <ArrowUpRight size={15}/></Link><span className="match-mark">L / 02</span></div></section>
    <section className="category-feature"><p className="eyebrow">A LITTLE SOMETHING FOR</p><h2>Every <em>you.</em></h2><div className="category-tiles">{[['LIPS','https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85','Lips'],['COMPLEXION','https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85','Face'],['EYES','https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85','Eyes']].map(([name,img,cat])=><Link to={`/shop?category=${cat}`} key={name} className="category-tile"><img src={img} alt={name}/><span>{name}<ArrowUpRight size={16}/></span></Link>)}</div></section>
    <section className="newsletter"><p className="eyebrow">A NOTE FROM US</p><h2>Good things, <em>occasionally.</em></h2><p>New drops, little rituals, and beauty notes in your inbox.</p><form onSubmit={e=>{e.preventDefault();alert('Thank you for joining LUSHÉ.')}}><input type="email" placeholder="Your email address" required/><button>JOIN THE LIST <ArrowUpRight size={15}/></button></form></section>
  </>;
}

function Shop({ products, add }) {
  const params = new URLSearchParams(window.location.search);
  const [category,setCategory]=useState(params.get('category')||'All');
  const [search,setSearch]=useState('');
  const [sort,setSort]=useState('featured');
  const shown=useMemo(()=>{let a=products.filter(p=>(category==='All'||p.category===category)&&`${p.name} ${p.type} ${p.shade}`.toLowerCase().includes(search.toLowerCase()));if(sort==='low')a.sort((x,y)=>x.price-y.price);if(sort==='high')a.sort((x,y)=>y.price-x.price);return a;},[products,category,search,sort]);
  return <main className="shop-page"><div className="shop-banner"><p className="eyebrow">THE LUSHÉ COLLECTION</p><h1>Little luxuries.<br/><em>Every day.</em></h1></div><div className="shop-toolbar"><div className="filters">{['All','Lips','Face','Eyes','Sets'].map(c=><button className={category===c?'selected':''} onClick={()=>setCategory(c)} key={c}>{c==='Face'?'COMPLEXION':c.toUpperCase()}</button>)}</div><div className="sort-tools"><label><Search size={15}/><input id="catalog-search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search beauty"/></label><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><span>{shown.length} products</span></div></div><div className="product-grid shop-grid">{shown.map((p,i)=><ProductCard key={p._id||p.name} product={p} add={add} index={i}/>)}</div></main>;
}

function ProductDetail({ products, add }) {
  const {id}=useParams();const decoded=decodeURIComponent(id||'');const product=products.find((p)=>(p._id||p.name)===decoded)||products[0];
  if(!product)return <div className="empty">Product not found.</div>;
  return <main className="detail-page"><div className="detail-photo"><img src={product.image} alt={product.name}/></div><div className="detail-info"><p className="eyebrow">{product.category} / {product.type}</p><h1>{product.name}</h1><strong>{money(product.price)}</strong><p>{product.description}</p><div className="shade-line"><span>SHADE</span><b>{product.shade}</b><i style={{background:'#a77d67'}}/></div><button className="button button-dark full" onClick={()=>add(product)}>ADD TO BAG — {money(product.price)}</button><p className="small-note">A considered essential for your everyday ritual.</p></div></main>;
}

function Cart({ cart, update, checkout }) {
  const entries=Object.values(cart);const total=entries.reduce((s,e)=>s+e.product.price*e.qty,0);
  return <main className="cart-page"><p className="eyebrow">YOUR EDIT</p><h1>Shopping <em>bag.</em></h1>{!entries.length?<div className="empty">Your bag is waiting for something lovely. <Link to="/shop">Explore the collection →</Link></div>:<div className="cart-layout"><div>{entries.map(({product,qty})=><div className="cart-row" key={product._id||product.name}><img src={product.image} alt={product.name}/><div><h3>{product.name}</h3><p>{product.shade}</p><button className="remove" onClick={()=>update(product,-qty)}>REMOVE</button></div><div className="qty"><button onClick={()=>update(product,-1)}>−</button>{qty}<button onClick={()=>update(product,1)}>+</button></div><strong>{money(product.price*qty)}</strong></div>)}</div><aside className="summary"><h3>ORDER SUMMARY</h3><p>Subtotal <span>{money(total)}</span></p><p>Shipping <span>Calculated at checkout</span></p><hr/><p className="total">Total <span>{money(total)}</span></p><button className="button button-dark full" onClick={checkout}>CONTINUE TO CHECKOUT</button><small>Checkout is a demo in this starter project.</small></aside></div>}</main>;
}


function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(`${API}/auth/${isRegister ? 'register' : 'login'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(isRegister
          ? { name: `${firstName} ${lastName}`.trim(), email, password }
          : { email, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || (isRegister ? 'Could not create account.' : 'Login failed.'));
      if (isRegister) {
        // Registration succeeded in the API. Show the newly created profile
        // immediately; prefer the server-returned user, with submitted fields
        // as a display-only fallback if the endpoint returns just a success message.
        const createdUser = data.user || {
          name: `${firstName} ${lastName}`.trim(),
          email: email.trim().toLowerCase()
        };
        localStorage.setItem('lushe-user', JSON.stringify(createdUser));
        setMessage('Account created successfully. Opening your profile…');
        navigate('/account', { replace: true });
      } else {
        if (data.user) localStorage.setItem('lushe-user', JSON.stringify(data.user));
        navigate('/account');
      }
    } catch (err) {
      setMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return <main className="auth-page">
    <div className="auth-image" role="img" aria-label="LUSHÉ beauty editorial">
      <div className="auth-image-caption"><span>L / 01</span><span>BEAUTY, SOFTLY.</span></div>
    </div>
    <section className="auth-panel"><div className="auth-form-wrap">
      <p className="eyebrow">THE LUSHÉ ACCOUNT</p>
      <h1>{isRegister ? 'Create account' : 'Login'}</h1>
      <p className="auth-intro">{isRegister ? 'A little space for your everyday favourites.' : 'Welcome back to your beauty ritual.'}</p>
      <form onSubmit={submit} className="auth-form">
        {isRegister && <div className="auth-name-fields">
          <input value={firstName} onChange={e=>setFirstName(e.target.value)} placeholder="First name" aria-label="First name" required />
          <input value={lastName} onChange={e=>setLastName(e.target.value)} placeholder="Last name" aria-label="Last name" required />
        </div>}
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" aria-label="Email" autoComplete="email" required />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password (minimum 8 characters)" aria-label="Password" autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={isRegister ? 8 : undefined} required />
        <button className="auth-submit" type="submit" disabled={busy}>{busy ? 'PLEASE WAIT…' : isRegister ? 'REGISTER' : 'SIGN IN'}</button>
      </form>
      {message && <p className="auth-message" role="status">{message}</p>}
      {!isRegister && <button className="auth-text-link" type="button" onClick={()=>setMessage('Password reset is not available yet.')}>Forgot your password?</button>}
      <p className="auth-switch">{isRegister ? 'Already have an account?' : "Don't have an account?"} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Sign up'}</Link></p>
    </div></section>
  </main>;
}

function AccountPage() {
  const [section, setSection] = useState('overview');
  const navigate = useNavigate();
  const [user] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('lushe-user') || 'null');
      return saved && saved.email && saved.name ? saved : null;
    } catch {
      return null;
    }
  });

  // Do not render the demo account dashboard for visitors who are not signed in.
  useEffect(() => {
    if (!user) navigate('/login', { replace: true });
  }, [user, navigate]);

  if (!user) return null;

  const displayName = user.name;
  const logout = () => {
    localStorage.removeItem('lushe-user');
    navigate('/login', { replace: true });
  };
  return <main className="account-page">
    <aside className="account-sidebar">
      { [['overview','Account overview'],['orders','Orders'],['addresses','Addresses']].map(([key,label]) =>
        <button key={key} className={section===key?'active':''} onClick={()=>setSection(key)}>{label}<span>{section===key?'●':'○'}</span></button>)}
      <div className="account-help">Need help? <a href="mailto:hello@lushe.com">Contact us.</a></div>
      <button className="account-logout" onClick={logout}>LOG OUT</button>
    </aside>
    <section className="account-content">
      {section==='overview' && <>
        <h1>Hi, {displayName.split(' ')[0]}</h1><hr/><h3>Your info</h3>
        <div className="account-info"><div><b>Name</b><p>{user.name}</p></div><div><b>Email</b><p>{user.email}</p></div></div>
        <hr/><div className="account-address-head"><b>Default address</b><button onClick={()=>setSection('addresses')}>VIEW ADDRESS BOOK</button></div><p className="muted">No default address saved yet.</p>
      </>}
      {section==='orders' && <><h1>Your orders</h1><hr/><p className="muted">Your order history will appear here once checkout and order APIs are connected.</p></>}
      {section==='addresses' && <><h1>Address book</h1><hr/><p className="muted">You haven't saved an address yet.</p><button className="account-logout" onClick={()=>alert('Address management API will be added next.')}>ADD ADDRESS</button></>}
    </section>
  </main>;
}


function Footer(){return <footer className="footer"><div className="footer-top"><Link className="footer-logo" to="/">lushé<span>.</span></Link><p>Beauty, softly. Made for your everyday.</p><Link to="/shop">DISCOVER THE EDIT ↗</Link></div><div className="footer-bottom"><span>© 2026 LUSHÉ BEAUTY</span><span>MADE WITH A LITTLE MORE INTENTION</span><span>INSTAGRAM ↗</span></div></footer>}

export default function App(){
 const [products,setProducts]=useState(fallbackProducts);
 const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('lushe-cart')||'{}')}catch{return {}}});
 useEffect(()=>{fetch(`${API}/products`).then(r=>r.ok?r.json():Promise.reject()).then(d=>{if(Array.isArray(d)&&d.length)setProducts(d)}).catch(()=>console.info('Using local fallback catalogue until API is connected.'));},[]);
 useEffect(()=>localStorage.setItem('lushe-cart',JSON.stringify(cart)),[cart]);
 const add=(product)=>setCart(old=>{const key=product._id||product.name;return {...old,[key]:{product,qty:(old[key]?.qty||0)+1}}});
 const update=(product,delta)=>setCart(old=>{const key=product._id||product.name;const qty=(old[key]?.qty||0)+delta;const next={...old};if(qty<=0)delete next[key];else next[key]={product,qty};return next;});
 const count=Object.values(cart).reduce((s,e)=>s+e.qty,0);
 const checkout=()=>{alert('Demo checkout: connect a payment provider and order API to accept real orders.');};
 return <><Header count={count}/><Routes><Route path="/" element={<Home products={products} add={add}/>}/><Route path="/shop" element={<Shop products={products} add={add}/>}/><Route path="/product/:id" element={<ProductDetail products={products} add={add}/>}/><Route path="/cart" element={<Cart cart={cart} update={update} checkout={checkout}/>}/><Route path="/login" element={<AuthPage mode="login"/>}/><Route path="/register" element={<AuthPage mode="register"/>}/><Route path="/account" element={<AccountPage/>}/><Route path="*" element={<Home products={products} add={add}/>}/></Routes><Footer/></>;
}
