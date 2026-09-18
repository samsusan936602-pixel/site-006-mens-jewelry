import {DatabaseSync,backup} from 'node:sqlite';
import {mkdirSync,chmodSync} from 'node:fs';
const dir='/var/backups/qelora-payments';mkdirSync(dir,{recursive:true,mode:0o700});
const target=dir+'/orders-'+new Date().toISOString().replace(/[:.]/g,'-')+'.sqlite';
const db=new DatabaseSync('/var/lib/qelora-payments/orders.sqlite',{readOnly:true});
await backup(db,target);db.close();chmodSync(target,0o600);console.log('Consistent private order backup created.');
