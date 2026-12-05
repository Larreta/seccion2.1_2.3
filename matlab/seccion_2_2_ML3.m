% 2.2-ML3 Conexión fuerte con MATLAB
% Ejercicio resuelto
As = {[0 0 1 1 1; 1 0 1 1 0; 0 1 0 0 0; 0 1 0 0 1; 1 1 0 0 0], [0 0 0 0 1; 0 0 1 1 0; 0 1 0 0 1; 1 0 0 0 0; 0 0 0 1 0]};
for k=1:numel(As)
 A=As{k}; n=size(A,1); R=zeros(n);
 for r=1:n-1, R=R+A^r; end
 disp(R); disp(all(R(~eye(n))>0));
end
