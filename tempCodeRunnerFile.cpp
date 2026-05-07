#include<iostream>
using namespace std;
class Player
{
   public:

   string name;
   int health;
   int armor;

   void showStatus()
{
   cout<<name<<endl;

   cout<<"Health = "<<health<<endl;

}
};

class Gun
{
   public:

   int damage;
   int ammo;
   void shoot(Player &enemy)

{
   enemy.health-=damage;
   ammo--;
   cout<<"Enemy health = "
   <<enemy.health<<endl;

   cout<<"Ammo = "
   <<ammo<<endl;
}
};

int main()
{

   Player p1;

   p1.name="Soldier";
   p1.health=100;

   Player enemy;

   enemy.name="Opponent";
   enemy.health=100;

   gun ak47;
   ak47.damage=30;
   ak47.ammo=10;

   ak47.shoot(enemy);

}