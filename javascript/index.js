function main(){
    var cost_of_each_bottle=20;
    var total_money=100;
    go_to_shop(cost_of_each_bottle,total_money);
}
function go_to_shop(cost,total){
    var result=total/cost;
    console.log("go out");
    console.log("turn left and go straight");
    console.log("turn right and go straight");
    console.log("we have " + total + " ruppees with us " + " each bottle cost " + cost + " so we can buy  " + result + " bottles");
}
main();