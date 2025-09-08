import { v4 as uuid } from 'uuid';
class Logger {
  constructor(){ this.sessionId=uuid(); this.buffer=[]; }
  _log(level,msg){ this.buffer.push({ts:new Date().toISOString(),level,msg}); }
  info(m){this._log('info',m);} warn(m){this._log('warn',m);} error(m){this._log('error',m);}
}
const logger=new Logger();
export default logger;
