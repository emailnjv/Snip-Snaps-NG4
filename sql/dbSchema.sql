create database SnipSnaps;
use SnipSnaps;
create table Users (
	UID varchar(100) primary key,
    FirstName varchar(50) not null,
    LastName varchar(50)not null,
    Email varchar(50)not null unique,
    Password varchar(50)not null,
    CreatedAt timestamp not null
);
create table Tags (
	UID varchar(100) primary key,
    Tag varchar(25) unique,
    NumberOfUses int
);
create table Snippets (
	UID varchar(100) primary key,
    UserID varchar(100) not null,
    TagIDs json,
    Language varchar(100) not null,
    private boolean,
    CreatedAt timestamp,
    favorited json,
    Snippet longtext not null,
    foreign key (UserID) references Users(UID)
)

