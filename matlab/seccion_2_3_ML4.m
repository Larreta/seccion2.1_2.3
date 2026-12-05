% 2.3-ML4 Transformaciones de una flecha
% Extremo original expresado en función de L
% La figura utilizada es ilustrativa; no se atribuye a la rutina original.
V=[-0.15 0.15 0.15 0.4 0 -0.4 -0.15; 0 0 1 1 1.5 1 1];
Vc=[V V(:,1)];
area0=polyarea(V(1,:),V(2,:));
matrices={[-1 0; 0 -1], [0.5 0; 0 0.5], [0.7071067811865476 0.7071067811865476; -0.7071067811865476 0.7071067811865476]};
etiquetas={'(a) opuesta', '(b) mitad', '(c) rotación'};
for k=1:numel(matrices)
 A=matrices{k}; W=A*V; Wc=[W W(:,1)];
 figure; plot(Vc(1,:),Vc(2,:),'--o',Wc(1,:),Wc(2,:),'-o');
 axis equal; grid on; legend('Original','Imagen'); title(etiquetas{k});
 disp(etiquetas{k}); disp('Vertices de la imagen (columnas):'); disp(W);
 fprintf('Area original: %.8g; imagen: %.8g; factor: %.8g\n',area0,polyarea(W(1,:),W(2,:)),abs(det(A)));
 assert(abs(polyarea(W(1,:),W(2,:))-abs(det(A))*area0)<1e-8);
end

