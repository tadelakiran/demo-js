function studentTotalMarks(maths , physics , social){
        let totalMarks = maths+physics+social;
        let aveMarks = (maths+physics+social) / 3;

        return {totalMarks , aveMarks};
}

let {totalMarks ,aveMarks } = studentTotalMarks(80,50,60);
console.log(`Total Marks : ${totalMarks}`)
console.log(`Average Marks : ${aveMarks.toFixed(2)}`)