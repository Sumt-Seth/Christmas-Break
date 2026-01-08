from website import create_app

app = create_app()

if __name__ == '__main__':
    app.run(debug=True)
    # every time we make a change, the server will automatically restart