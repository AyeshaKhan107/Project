import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTheme } from '../utils/theme';
export default function Nav(){
  const rt = useRouter();
  const { theme, toggle } = useTheme();
  const links = [['/', 'Home'], ['/about','About'], ['/projects','Projects'], ['/contact','Contact'], ['/notes','Notes']];
  return (
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        {links.map(([href,label])=>(
          <Link key={href} href={href}><a className={rt.pathname===href? 'active':''}>{label}</a></Link>
        ))}
      </div>
      <div className="theme-toggle">
        <button className="button ghost" onClick={toggle}>{theme==='dark' ? 'Light' : 'Dark'} Theme</button>
      </div>
    </div>
  );
}
