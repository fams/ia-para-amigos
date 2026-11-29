"""Treino didático, sem framework, de uma rede pequena no MNIST."""
import argparse,json,urllib.request
from pathlib import Path
import numpy as np
URL='https://storage.googleapis.com/tensorflow/tf-keras-datasets/mnist.npz'
def load(p):
 p=Path(p); p.parent.mkdir(parents=True,exist_ok=True)
 if not p.exists(): urllib.request.urlretrieve(URL,p)
 d=np.load(p); return (d['x_train'].astype('f4')/255,d['y_train']),(d['x_test'].astype('f4')/255,d['y_test'])
def oh(y):
 z=np.zeros((len(y),10),'f4'); z[np.arange(len(y)),y]=1; return z
def sm(z):
 e=np.exp(z-z.max(1,keepdims=True)); return e/e.sum(1,keepdims=True)
def fw(x,p):
 h=np.maximum(0,x@p['W1']+p['b1']); return h,sm(h@p['W2']+p['b2'])
def acc(x,y,p): return float((fw(x.reshape(len(x),-1),p)[1].argmax(1)==y).mean())
def init(n_in,hidden,n_out,seed):
 r=np.random.default_rng(seed)
 return {'W1':r.normal(0,.05,(n_in,hidden)).astype('f4'),'b1':np.zeros(hidden,'f4'),'W2':r.normal(0,.05,(hidden,n_out)).astype('f4'),'b2':np.zeros(n_out,'f4')}
def train(x,y,xt,yt,hidden=32,epochs=3,seed=7):
 r=np.random.default_rng(seed); p=init(784,hidden,10,r); Y=oh(y); hist=[]
 for ep in range(1,epochs+1):
  order=r.permutation(len(x)); total=0
  for i in range(0,len(x),128):
   ids=order[i:i+128]; xb=x[ids].reshape(len(ids),-1); yb=Y[ids]; h,q=fw(xb,p); total+=float(-np.sum(yb*np.log(q+1e-9)))
   d2=(q-yb)/len(ids); g2=h.T@d2; gb2=d2.sum(0); d1=(d2@p['W2'].T)*(h>0); g1=xb.T@d1; gb1=d1.sum(0)
   for k,g in [('W1',g1),('b1',gb1),('W2',g2),('b2',gb2)]: p[k]-=.35*g
  hist.append({'epoch':ep,'train_loss':total/len(x),'test_accuracy':acc(xt,yt,p)})
 return p,hist
def main():
 a=argparse.ArgumentParser(); a.add_argument('--epochs',type=int,default=3); a.add_argument('--hidden-size',type=int,default=32); a.add_argument('--limit-train',type=int,default=12000); a.add_argument('--limit-test',type=int,default=2000); a.add_argument('--out-dir',default='.'); a.add_argument('--seed',type=int,default=7); a=a.parse_args(); out=Path(a.out_dir); (x,y),(xt,yt)=load(out/'mnist.npz'); x,y=x[:a.limit_train],y[:a.limit_train]; xt,yt=xt[:a.limit_test],yt[:a.limit_test]; p,h=train(x,y,xt,yt,a.hidden_size,a.epochs,a.seed); q=fw(xt.reshape(len(xt),-1),p)[1]; pred=q.argmax(1); metrics={'seed':a.seed,'hidden_size':a.hidden_size,'epochs':a.epochs,'train_examples':len(x),'test_examples':len(xt),'history':h,'final_test_accuracy':float((pred==yt).mean()),'final_test_loss':float(-np.log(q[np.arange(len(yt)),yt]+1e-9).mean())}; json.dump(metrics,open(out/'metrics.json','w'),indent=2); before=fw(xt.reshape(len(xt),-1),init(784,a.hidden_size,10,a.seed))[1]; ids=list(np.where(pred==yt)[0][:4])+list(np.where(pred!=yt)[0][:4]); json.dump([{'kind':'acerto' if pred[i]==yt[i] else 'erro','truth':int(yt[i]),'prediction':int(pred[i]),'before':int(before[i].argmax()),'scores_before':before[i].tolist(),'scores_after':q[i].tolist(),'confidence':float(q[i,pred[i]]),'pixels':(xt[i]*255).astype('uint8').ravel().tolist()} for i in ids],open(out/'samples.json','w')); print(json.dumps(metrics,indent=2))
if __name__=='__main__': main()
