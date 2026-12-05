% 2.3-ML1 Circunferencia y elipses sucesivas
% Ejercicio resuelto
t=linspace(0,2*pi,400); V=[cos(t);sin(t)];
A=diag([0.5,1]);
plot(V(1,:),V(2,:)); hold on
for k=1:3, W=A^k*V; plot(W(1,:),W(2,:)); end
axis equal; grid on
