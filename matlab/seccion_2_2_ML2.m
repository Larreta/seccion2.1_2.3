% 2.2-ML2 Clanes con MATLAB
% Ejercicio resuelto
A = [0 1 1 0 1; 1 0 0 1 0; 0 1 0 0 1; 0 1 1 0 1; 1 0 0 1 0];
S=A.*A'; disp('Matriz reciproca S:'); disp(S);
disp('S^3:'); disp(S^3);
n=size(A,1); candidatos={};
for k=3:n
 grupos=nchoosek(1:n,k);
 for fila=1:size(grupos,1)
  g=grupos(fila,:);
  if all(all(S(g,g)+eye(k)==ones(k)))
   candidatos{end+1}=g;
  end
 end
end
clanes={};
for i=1:numel(candidatos)
 maximal=true;
 for j=1:numel(candidatos)
  if numel(candidatos{j})>numel(candidatos{i}) && all(ismember(candidatos{i},candidatos{j}))
   maximal=false;
  end
 end
 if maximal, clanes{end+1}=candidatos{i}; end
end
if isempty(clanes), disp('No hay clanes.'); end
for k=1:numel(clanes), disp('Clan (indices P):'); disp(clanes{k}); end

