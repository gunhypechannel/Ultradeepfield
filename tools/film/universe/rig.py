"""rig.py: finds the spine of the coiled Leviathan model and stores, per vertex, how far along it sits and its offset, so it can swim along any curve"""
import json,struct,numpy as np
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import dijkstra,connected_components; from scipy.ndimage import gaussian_filter1d as gf
b=open("C:/home/claude/ultradeepfield/docs/models/w_leviathan.glb","rb").read(); n=struct.unpack("<I",b[12:16])[0]; J=json.loads(b[20:20+n]); B=b[28+n:]
def acc(i):
    a=J["accessors"][i]; v=J["bufferViews"][a["bufferView"]]; c={"VEC3":3,"VEC2":2,"SCALAR":1}[a["type"]]; t={5126:"f4",5125:"u4",5123:"u2"}[a["componentType"]]; return np.frombuffer(B,t,a["count"]*c,v.get("byteOffset",0)+a.get("byteOffset",0)).reshape(-1,c)
p=J["meshes"][0]["primitives"][0]; P=acc(p["attributes"]["POSITION"]).astype(float); N=acc(p["attributes"]["NORMAL"]).astype(float); I=acc(p["indices"]).reshape(-1,3); print(p["attributes"],J["nodes"])
u,ix=np.unique(np.round(P,4),axis=0,return_inverse=True); ix=ix.ravel(); T=ix[I]; e=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); w=np.linalg.norm(u[e[:,0]]-u[e[:,1]],axis=1)+1e-6; m=len(u); G=coo_matrix((w,(e[:,0],e[:,1])),(m,m)).tocsr(); G=G.maximum(G.T)
k,l=connected_components(G); c=np.bincount(l); print("verts",m,"parts",k,np.sort(c)[::-1][:8])
main=np.where(l==c.argmax())[0]
d=dijkstra(G,indices=main[0]); d[~np.isfinite(d)]=-1; a=d.argmax(); d=dijkstra(G,indices=a); d[~np.isfinite(d)]=-1; z=d.argmax(); print("ends",u[a],u[z],"length",d[z])
np.savez("rig0.npz",u=u,ix=ix,d=d,l=l,T=T,P=P,N=N); bins=np.linspace(0,d.max(),61)
for i in range(60):
    q=np.where((d>=bins[i])&(d<bins[i+1]))[0]; s=G[q][:,q]; k2,l2=connected_components(s); cc=np.bincount(l2); o=np.argsort(-cc)[:3]; print(i,len(q),[(int(cc[j]),np.round(u[q][l2==j].mean(0),2).tolist(),round(float(np.linalg.norm(u[q][l2==j]-u[q][l2==j].mean(0),axis=1).mean()),3)) for j in o if cc[j]>12])
