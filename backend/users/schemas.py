from ninja import Schema


class CreateUserSchema(Schema):
    email: str
    first_name: str
    last_name: str
    password: str


class UserResponseAttributes(Schema):
    email: str
    first_name: str
    last_name: str
    date_joined: str
    is_active: bool
    is_staff: bool


class CreateUserResponse(Schema):
    id: str
    attributes: UserResponseAttributes


class TokenResponse(Schema):
    access_token: str


class LoginParams(Schema):
    email: str
    password: str


class LogoutParams(Schema):
    refresh_token: str