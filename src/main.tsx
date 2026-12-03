import './pwa/installPromptStore';
import {createRoot} from 'react-dom/client';
import {MAINTENANCE_ENABLED} from './maintenance-config';

if(MAINTENANCE_ENABLED){
  if('serviceWorker' in navigator)void navigator.serviceWorker.register(import.meta.env.BASE_URL+'sw.js',{scope:import.meta.env.BASE_URL,updateViaCache:'none'}).catch(()=>{});
  void import('./Maintenance').then(({default:Maintenance})=>{createRoot(document.getElementById('root')!).render(<Maintenance/>);});
}else{
  void import('./bootstrap');
}
