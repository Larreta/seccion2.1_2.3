% 2.3-ML2 Áreas y composición
% Ejercicio resuelto
V=[0 1 1 0; 0 0 1 1];
Vc=[V V(:,1)];
area0=polyarea(V(1,:),V(2,:));
matrices={[2.0 0.0; 0.0 4.0]};
etiquetas={'Imagen'};
for k=1:numel(matrices)
 A=matrices{k}; W=A*V; Wc=[W W(:,1)];
 figure; plot(Vc(1,:),Vc(2,:),'--o',Wc(1,:),Wc(2,:),'-o');
 axis equal; grid on; legend('Original','Imagen'); title(etiquetas{k});
 disp(etiquetas{k}); disp('Vertices de la imagen (columnas):'); disp(W);
 fprintf('Area original: %.8g; imagen: %.8g; factor: %.8g\n',area0,polyarea(W(1,:),W(2,:)),abs(det(A)));
 assert(abs(polyarea(W(1,:),W(2,:))-abs(det(A))*area0)<1e-8);
end
A=diag([2 4]); B=diag([1/2 1/4]);
Z=B*A*V; disp('AB y BA:'); disp(A*B); disp(B*A);
assert(norm(B*A-eye(2),'fro')<1e-12);
fprintf('Area compuesta: %.8g\n',polyarea(Z(1,:),Z(2,:)));

