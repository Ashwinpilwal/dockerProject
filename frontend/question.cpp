#include <iostream>
#include <cmath>

using namespace std;
int main(){
    string input;
    cout<<"Enter the string:";
    cin>>input;
    

    int t;
    cout<<"Enter t: ";
    cin>>t;
    string newStr = input;



    // for (int i = 0; i < t*input.size(); i++)
    // {
        
    //    char a = newStr[i];
    //    if (a>='a'&&a<'z')
    //    {
    //     newStr.push_back(a+1);
    //    }else if(a=='z'){
    //     newStr.push_back('a');
    //     newStr.push_back('b');     
        
    //    }   
    // } 
    // cout<<newStr;
    for (int i = 0; i < t*input.size(); i++)
    {
        
       char a = newStr[i];
       if (a>='a'&&a<'z')
       {
        newStr[i] = (a+1);
        newStr[i] += 1;
       }else if(a=='z'){
        newStr[i] = ('ab');    
       }   
    } 
    cout<<newStr;



    return  0;



}