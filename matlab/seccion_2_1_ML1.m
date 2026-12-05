% 2.1-ML1 Generador de código (4,5)
% Ejercicio resuelto
M = dec2bin(0:15,4).' - '0';
s = sum(M,1);
w = mod(s,2);
C = [M; w];
assert(all(mod(sum(C,1),2)==0));
disp(C)
