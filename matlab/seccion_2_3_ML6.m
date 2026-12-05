% 2.3-ML6 Paralelogramo objetivo
% Faltan vértices originales de planelt
% La figura utilizada es ilustrativa; no se atribuye a la rutina original.
V=[0 1 1 0; 0 0 1 1];
Vc=[V V(:,1)];
area0=polyarea(V(1,:),V(2,:));
matrices={[-3 -1; -1 -2]};
etiquetas={'Imagen'};
for k=1:numel(matrices)
 A=matrices{k}; W=A*V; Wc=[W W(:,1)];
 figure; plot(Vc(1,:),Vc(2,:),'--o',Wc(1,:),Wc(2,:),'-o');
 axis equal; grid on; legend('Original','Imagen'); title(etiquetas{k});
 disp(etiquetas{k}); disp('Vertices de la imagen (columnas):'); disp(W);
 fprintf('Area original: %.8g; imagen: %.8g; factor: %.8g\n',area0,polyarea(W(1,:),W(2,:)),abs(det(A)));
 assert(abs(polyarea(W(1,:),W(2,:))-abs(det(A))*area0)<1e-8);
end
H=[1 1/3;0 1]; D=diag([-3 -5/3]); K=[1 0;1/3 1];
assert(norm(K*D*H-matrices{1},'fro')<1e-12);
disp('Composicion para el ejemplo U=I:'); disp(K*D*H);

