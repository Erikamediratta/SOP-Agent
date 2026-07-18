export function cosineSimilarity(vecA:number[],vecB:number[]):number{
    let dotProduct=0;
    let magA=0;
    let magB=0;

    for(let i=0;i<vecA.length;i++)
    {
        dotProduct= dotProduct+vecA[i]*vecB[i];
        magA=magA+(vecA[i]*vecA[i]);
        magB=magB+(vecB[i]*vecB[i]);

    }
    magA=Math.sqrt(magA);
    magB=Math.sqrt(magB);

    return dotProduct/(magA*magB);
}