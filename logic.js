const knightMoves = [
  [2, 1],
  [2, -1],
  [-2, 1],
  [-2, -1],
  [1, 2],
  [1, -2],
  [-1, 2],
  [-1, -2],
];

function isValidPosition(x, y) {
  return x >= 0 && x <= 7 && y >= 0 && y <= 7;
}

function getValidMoves(position) {
  const [x, y] = position;
  const validMoves = [];
    for (const[dx,dy]of knightMoves){
        const newX = dx +x;
        const newY = dy +y; 
        if (isValidPosition(newX, newY)){
            validMoves.push([newX,newY]);
        }
    }
    return validMoves;
}

function knightTravails(start, end) {
   
    if (start[0] === end[0] && start[1] === end[1]) {
      console.log(`You made it in 0 moves! Here's your path:`);
      console.log(`[${start}]`);
      return;
    }

    const queue = [[start, [start]]];

    const visited = new Set();
    visited.add(start.toString());

    while(queue.length>0){
        const [currentPos, path] =queue.shift();

        const validMoves = getValidMoves(currentPos);

        for(const move of validMoves){
            if(move[0]===end[0]&& move[1]===end[1]){
                const finalPath =[...path, move];
                console.log(`you made it in ${finalPath.length - 1} moves! Here's your path`)
                finalPath.forEach(pos=>console.log(`[${pos}]`));
             return;
            }
            const moveKey = move.toString();
            if(!visited.has(moveKey)){
                visited.add(moveKey);
                queue.push([move,[...path, move]]);
                
            }
        }
    }
}









console.log('test 1:')
knightTravails([3,3], [4,3]);

console.log('test 2:')
knightTravails([0,0],[7,7]);